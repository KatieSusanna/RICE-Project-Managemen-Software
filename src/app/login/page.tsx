'use client';
import Link from "next/link";
import {gowun_dodum} from "@/app/UI/fonts";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import InputBox from "../components/InputBox";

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
     <h1 className={`${gowun_dodum.className} text-4xl text-slate-900dark:text-[#E0E0E0] pb-3`}>Welcome back!</h1>
  
     <div className="flex flex-col gap-4">
        <InputBox id="email" type="text" placeholder="Email" />
        <InputBox id="password" type="password" placeholder="Password" />
     </div>
    
     <button
     className={`bg-blue-400 text-slate-950 font-bold py-2 px-5 rounded-md`}
     onClick={() => handleLogin()}>
        Login 
     </button>
     <p className="pt-1">
        {"Don't have an account? "}
        <Link href="/createProfile" className="text-blue-500 underline">
            Create one here!
        </Link>
    </p>
            


     </div>
    )
}