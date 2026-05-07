'use client';
import Link from "next/link";
import {gowun_dodum} from "@/app/UI/fonts";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { useState } from "react";
import InputBox from "../components/InputBox";
import { Label } from "@headlessui/react";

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
   
     <h1 className={`${gowun_dodum.className} text-4xl text-slate-900 dark:text-[#E0E0E0] pb-3`}>Welcome back!</h1>
  
     <div className="flex flex-col gap-4">
        <div>
        <p className="block text-lg font-medium text-gray-800 dark:text-gray-300 mb-1">
            Email
        </p>
        <InputBox id="email" type="text" placeholder="Email" />
        </div>
        <div>
        <p className="block text-lg font-medium text-gray-800 dark:text-gray-300 mb-1">
            Password
        </p>
        <InputBox id="password" type="password" placeholder="Password" />
        </div>
     </div>

     {errorMessage && (
        <div
            className="flex items-center gap-2 bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded text-sm max-w-md shadow-sm animate-fade-in mt-2"
            role="alert"
            aria-live="polite"
        >
            <svg className="w-5 h-5 text-red-500 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.054 0 1.658-1.14 1.105-2.045l-6.928-11.99c-.526-.91-1.684-.91-2.21 0l-6.928 11.99c-.553.905.051 2.045 1.105 2.045z" />
            </svg>
            <span>{errorMessage}</span>
        </div>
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