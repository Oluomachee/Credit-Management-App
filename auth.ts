import NextAuth from "next-auth"
import credentials from "next-auth/providers/credentials"
import prisma from "./lib/db"
import { hashPassword } from "./lib/utils"
import bcrypt from "bcryptjs"


export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [credentials({
    name: "Credentials",
    credentials: {
      email: { label: "email", type: "email", placeholder: "Input Your valid email" },
      password: { label: "password", type: "password", placeholder: "Input Password" },
      firstname: { label: "firstname", type: "firstname", placeholder: "Input Your Firstname" },
      Lastname: { label: "lastname", type: "lastname", placeholder: "Input Your lastname" }
    },
    authorize: async (credentials) => {
      const email = credentials.email as string
      const password = credentials.password as string
      const firstname = credentials.firstname as string
      const lastname = credentials.Lastname as string
      if (!email || !password || !firstname || !lastname) {
        return null
      }
      let user = await prisma.user.findUnique({
        where: { email: email }
      })
      if (!user){
        console.log('User does not exist')
        const hashedPassword = hashPassword(password)
        user = await prisma.user.create({
          data: {email:email, passwordhash:hashedPassword, firstname:firstname, lastname:lastname}
        })
      }else{
        console.log('User exists')
        const ismatch=bcrypt.compareSync(password,user.passwordhash)
        if (!ismatch){
          return null
        }
      }
      return user
    }
  })]
})

