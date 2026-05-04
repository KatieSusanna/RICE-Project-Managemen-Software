
import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { getUserByEmail } from "@/app/lib/data"
import bcrypt from 'bcrypt';
import { Pool } from "@neondatabase/serverless"
import NeonAdapter from "@auth/neon-adapter"

const pool = new Pool({ connectionString: process.env.DATABASE_URL })


export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: NeonAdapter(pool),
  session: { strategy: "jwt" },
  callbacks: {
    authorized: async ({auth}) => {
      return !!auth
    },
    jwt: async ({ token, user }) => {
      if (user) {
        token.id = user.id;
        token.email = user.email;
      }
      return token;
    },
    session: async ({ session, token }) => {
      session.user.id = token.id as string;
      session.user.email = token.email as string;
      return session;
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
        
          const userWithoutPassword = { ...user };
          delete userWithoutPassword.password_hash;
          return userWithoutPassword;
      }
    })
  ],
   pages: {
    signIn: '/login',
  },
})






