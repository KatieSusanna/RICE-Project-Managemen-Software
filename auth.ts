import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { getUserByEmail } from "@/app/lib/data"
import bcrypt from 'bcrypt';



export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {}
      },
      authorize: async (credentials) => {
        
          const user = await getUserByEmail(credentials.email as string)
          console.log("User fetched from database:", user)

          

        if (!user) {
          return null
        }

   

        const passwordMatch = await bcrypt.compare(
          credentials.password as string,
          user.password_hash
        )

        if (!passwordMatch) {
          console.log("Password mismatch")
          return null
        }
        
          return user
      }
    })
  ],
   pages: {
    signIn: '/login',
  },
})