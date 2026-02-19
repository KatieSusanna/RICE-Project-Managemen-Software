import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import bcrypt from "bcrypt"
import { getUserByEmail } from "@/app/lib/data"



export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {}
      },
      authorize: async (credentials) => {
        
          const user = getUserByEmail(credentials.email as string)
          console.log("User fetched from database:", user)

          
        
          return user
      }
    })
  ],
   pages: {
    signIn: '/login',
  },
})