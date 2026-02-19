'use client';
import Link from "next/link";
import {gowun_dodum} from "@/app/UI/fonts";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

export default function Login() {
    const router = useRouter();

    async function handleLogin() {
        const email = (document.getElementById("email") as HTMLInputElement).value;
        const password = (document.getElementById("password") as HTMLInputElement).value;
        const result = await signIn("credentials", { email: email, password: password, redirect: false })
        console.log("Sign in result:", result)
        if (result?.error) {
            console.log("Login failed:", result.error)
        } else {
            console.log("Login successful!")
            router.push("/dashboard")
        }
        
    }
    

    return(
     <div className={`flex flex-col justify-center items-center h-full gap-4`}> 
    {/* the font itself is an object from a custom class defined in fonts.ts 
    this object needs to be parsed to classname for it to be used */}
     <h1 className={`${gowun_dodum.className} text-3xl`}>Welcome back!</h1>
  
     <div>
        <input 
            id = "email"
            type = "text"
            placeholder="Email" 
            className={`w-[400px] p-4 text-gray-900 border border-gray-300 rounded-xl bg-gray-50 text-base focus:ring-blue-500 focus:border-cyan-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500`}
        />
     </div>
     <div>
         <input 
            id = "password"
            type = "password"
            placeholder="Password" 
            className={`w-[400px] p-4 text-gray-900 border border-gray-300 rounded-xl bg-gray-50 text-base focus:ring-blue-500 focus:border-cyan-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500`}   
        />
     </div>
    
     <button
     className={`bg-blue-400 text-slate-950 font-bold py-2 px-5 rounded-md`}
     onClick={() => handleLogin()}>
        Login 
     </button>
     <h1 className="pt-5">
        {"Don't have an account? "}
        <Link href="/createProfile" className="text-blue-500 underline">
            Create one here!
        </Link>
    </h1>
            


     </div>
    )
}