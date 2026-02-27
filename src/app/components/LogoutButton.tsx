"use client"
import { signOut, useSession } from "next-auth/react"

export default function LogoutButton() {
  const { data: session } = useSession()

  if (!session) return null

  return (
    <button 
      className="px-4 py-2 rounded-lg bg-gray-300 dark:bg-gray-600 text-black dark:text-white hover:bg-gray-400 dark:hover:bg-gray-500 transition-colors duration-200 font-medium"
        onClick={() => signOut({ callbackUrl: "/login" })}>
      Logout
    </button>
  )
}