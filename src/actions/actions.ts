'use server';

import { auth, signIn, signOut } from "@/auth";
import prisma from "@/lib/db";
import { AuthError } from "next-auth";
import bcrypt from "bcryptjs";
import { Loan, LoanStatus } from "@prisma/client/edge";
import { Borrower } from "@/app/payments/columns";
import { countReset } from "console";

export async function signupuser(email: string, password: string, firstname: string, lastname: string) {
    try {
        const existinguser = await prisma.user.findUnique({
            where: {
                email: email
            }
        });
        if (existinguser) {
            return { success: false, message: 'User already exist' }
        }
        const hashedPassword = await bcrypt.hash(password, 10)
        await signIn("credentials", { email: email, password: hashedPassword, firstname: firstname, lastname: lastname, redirect: false })
        return { success: true, message: 'User created successfully' }
    } catch (error) {
        if (error instanceof AuthError) {
            switch (error.type) {
                case "CredentialsSignin":
                    return { success: false, message: 'Invalid email User' }
            }
        }
    } return { success: false, message: 'Something went wrong' }
}

export async function logOut() {
    await signOut()
}

export async function getborrowerswithloans(){

    const data =  await prisma.borrower.findMany({
        include:{
            loans: {
                select: {
                    amount: true,
                    status: true
                    
                }
            }
        }
    })


    const borrowers = data.map((a) => {
        return {
            id: a.id.toString(),
            name: a.name,
            phone: a.phone,
            loans: a.loans,
            address: a.address,
            email: a.email,
            notes: a.notes,
        }
    })

    return borrowers
}

    export async function getborrowercount(){
        try{
            const count = await prisma.borrower.count()
            return count
        }catch (error){
            console.error("Error counting borrowers", error)
            
        }
    }

    export async function getusercount(){
        try{
            const count = await prisma.user.count()
            return count 
        }catch(error){
            console.error("Error counting Users")
        }
    }


export async function addborrower(name: string, phone: string, email: string, address: string, notes: string) {
    try {
        const newborrower = await prisma.borrower.create({
            data: { name: name, phone: phone, email: email, address: address, notes: notes }
        })
        return newborrower

    } catch (error) {
        return { success: false, message: "borrower not created" }
    }
}

export async function getborrower() {
    try {
        const borrowers = await prisma.borrower.findMany({
            orderBy: { createdAt: "desc" },
        })
        return borrowers
    } catch(error) {
        return{success:false, message:"borrower not found"}
     }
}

export async function signin(email: string, password: string) {
    try {
        const hashedPassword = await bcrypt.hash(password, 10)
        const existinguser = await prisma.user.findUnique({
            where: { email: email }
        })
        if (!existinguser) {
            return { success: false, message: "Invalid User" }
        } else {
            await signIn("credentials", { email: email, password: hashedPassword, redirect: false })
        }
    } catch (error) {
        if (error instanceof AuthError) {
            switch (error.type) {
                case "CredentialsSignin":
                    return { success: false, message: "Invalid email or password" }
                default: return { success: false, message: "Something went wrong" }
            }
        }
        return { success: false, message: "Something went wromg" }
    }

}