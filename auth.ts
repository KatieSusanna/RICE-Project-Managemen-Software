import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { getUserByEmail } from "@/app/lib/data"
import bcrypt from 'bcrypt';


export const { handlers, signIn, signOut, auth } = NextAuth({
  callbacks: {
    authorized: async ({auth}) => {
      
      return !!auth
    }
  },
  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {}
      },
      authorize: async (credentials) => {
        
          const user = await getUserByEmail(credentials.email as string)
        
        if (!user) {
          return null
        }

        const passwordMatch = await bcrypt.compare(
          credentials.password as string,
          user.password_hash
        )

        if (!passwordMatch) {
          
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