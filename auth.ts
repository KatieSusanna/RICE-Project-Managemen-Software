import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"



export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: {},
        password: {}
      },
      authorize: async (credentials) => {
        let user = null

        console.log("authorisation called with credentials:", credentials)

        user = null //replace with database query to find user by email and hashed password

        if (!user) {
          console.log("Invalid email or password")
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