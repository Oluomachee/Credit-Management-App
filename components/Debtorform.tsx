'use client'
import React, { useState, useTransition } from 'react'
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from './ui/form'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { useRouter } from 'next/navigation'
import { Loader2 } from 'lucide-react'
import { addborrower } from '@/src/actions/actions'
import { Router } from 'next/router'
export function Debtorform() {
 const [isPending, startTransition] = useTransition()
 const [message, setMessage] = useState("")   
   


    
    const formSchema = z.object({
        name: z.string().min(2, {message: "Name must be at least 2 characters"})
        .max(50,{message: "Name too long"}),

        email: z.string().email().min(8, {
            message: "Input valid email",
        }),

        phone: z.string().regex(/^[0-9]{11}$/, {message: "Phone number must be 11 digits"}),

        address: z.string()
        .min(5,{message: "Address must be at least 5 characters"}),
        // loans: z.number({invalid_type_error:"Loan amount must be a number"})
        // .postive({message: "Loan amount must be greater than 0"}),

        notes: z.string()
        .max(200, {message: "Notes can't exceed 200 characters"})
        .optional(),

    })
    async function onSubmit(values: z.infer<typeof formSchema>) {
        
        startTransition(async () =>{
            try{
                const res = await addborrower(
                    values.name,
                    values.phone,
                    values.email,
                    values.address,
                    values.notes?? ""
                    
                )
                if ("success" in res && !res.success){
                    setMessage("Borrower added successfully")
                    form.reset({
                        name: "",
                        phone: "",
                        email: "",
                        address: "",
                        notes: "",
                    })
                    
                    
                }
            }catch (error){
                setMessage("Error adding borrower")
            }
        })

 
    }
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            email: "",
            phone: "",
            address: "",
            notes: "",
            

        }

    })
    const{reset} = form;
    const loading =  form.formState.isSubmitting;
    return (
        <div>

        
            <Form  {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 border-black border-2 rounded-xl pb-4 w-96 place-items-center pt-6 ">
                    <FormField
                        control={form.control}

                        name="name"
                        render={({ field }) => (
                            <FormItem className="w-xs ">
                                <div className='place-items-center'>
                                   
                                </div>
                                <FormDescription className='text-black text-3xl text-center font-bold'>
                                    Debtor's Details
                                </FormDescription>

                                <FormLabel className="text-black">Name</FormLabel>
                                <FormControl>
                                    <Input className="text-black bg-white" type="name" placeholder="Input Debtor's name here" {...field} />
                                </FormControl>

                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem className="w-xs">
                                <FormLabel className="text-black" >Email</FormLabel>
                                <FormControl>
                                    <Input className="text-black bg-white" type="Email" placeholder="Input Debtor's email here" {...field} />
                                </FormControl>
                                <FormDescription>

                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}

                        name="phone"
                        render={({ field }) => (
                            <FormItem className="w-xs ">
                                <div className='place-items-center'>
                                    
                                </div>
                                <FormDescription className='text-white text-3xl text-center font-bold'>
                                    
                                </FormDescription>

                                <FormLabel className="text-black">Phone Number</FormLabel>
                                <FormControl>
                                    <Input className="text-black bg-white" type="phone" placeholder="Input Debtor's Phone number here" {...field} />
                                </FormControl>

                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}

                        name="address"
                        render={({ field }) => (
                            <FormItem className="w-xs ">
                                <div className='place-items-center'>
                                    
                                </div>
                                <FormDescription className='text-white text-3xl text-center font-bold'>
                                    
                                </FormDescription>

                                <FormLabel className="text-black">Address</FormLabel>
                                <FormControl>
                                    <Input className="text-black bg-white" type="address" placeholder="Input Debtor's address here" {...field} />
                                </FormControl>

                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}

                        name="notes"
                        render={({ field }) => (
                            <FormItem className="w-xs ">
                                <div className='place-items-center'>
                                   
                                </div>
                                <FormDescription className='text-white text-3xl text-center font-bold'>
                                
                                </FormDescription>

                                <FormLabel className="text-black">Note</FormLabel>
                                <FormControl>
                                    <Input className="text-black bg-white" type="note" placeholder="Input Additional info here" {...field} />
                                </FormControl>

                                <FormMessage />
                            </FormItem>
                        )}
                    />
                   <div className='place-items-center'>
                     <Button  type="submit" disabled={loading}>
                        {loading?<Loader2 className='animate-spin'/>:"Submit"}
                        </Button>
                   </div>
                    


                </form>
            </Form>
        </div>
    )
}

