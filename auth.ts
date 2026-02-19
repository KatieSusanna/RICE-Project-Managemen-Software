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
        console.log("HERE IS USER + PASSWORD " + credentials.email, credentials.password)
          if (credentials.email === "test@example.com" && credentials.password === "password123") {
          const user = {
            id: "1",
            email: "test@example.com",
            name: "Test User"
          }
          
        
          return user
        }

        console.log("Invalid email or password")

        // if (!user) {
        //   console.log("Invalid email or password")
        //   return null
        // }

        return null // Return null if authentication fails

      }
    })
  ],
   pages: {
    signIn: '/login',
  },
})