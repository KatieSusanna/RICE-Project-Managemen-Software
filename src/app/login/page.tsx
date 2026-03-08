'use client';
import Link from "next/link";
import {gowun_dodum} from "@/app/UI/fonts";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useState } from "react";
import InputBox from "../components/InputBox";

export default function Login() {
    const router = useRouter();
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function handleLogin() {
        setErrorMessage(null);
        setIsSubmitting(true);

        try {
            const email = (document.getElementById("email") as HTMLInputElement).value;
            const password = (document.getElementById("password") as HTMLInputElement).value;
            const result = await signIn("credentials", { email: email, password: password, redirect: false })
            
            if (result?.error) {
                setErrorMessage("Invalid email or password");
            } else {
                router.push("/dashboard")
            }
        } catch {
            setErrorMessage("Unable to connect. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    }
    

    return(
     <div className={`flex flex-col justify-center items-center h-full gap-4`}> 
    {/* the font itself is an object from a custom class defined in fonts.ts 
    this object needs to be parsed to classname for it to be used */}
     <h1 className={`${gowun_dodum.className} text-4xl text-slate-900 dark:text-[#E0E0E0] pb-3`}>Welcome back!</h1>
  
     <div className="flex flex-col gap-4">
        <InputBox id="email" type="text" placeholder="Email" />
        <InputBox id="password" type="password" placeholder="Password" />
     </div>

     {errorMessage && (
        <p className="text-red-500 text-sm" role="alert" aria-live="polite">
            {errorMessage}
        </p>
     )}
    
     <button
     className={`bg-blue-400 text-slate-950 font-bold py-2 px-5 rounded-md disabled:opacity-60`}
     disabled={isSubmitting}
     onClick={() => handleLogin()}>
        {isSubmitting ? 'Logging in...' : 'Login'}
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