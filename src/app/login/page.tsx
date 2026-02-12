'use client';
import Link from "next/link";
import {gowun_dodum} from "@/app/UI/fonts";
import { useRouter } from "next/navigation";
import InputBox from "../components/InputBox";

export default function Login() {
    const router = useRouter();
    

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
    className={`bg-[#356afd] hover:bg-[#2858d4] text-white font-bold py-2 px-5 rounded-md dark:bg-[#4a7bff] dark:hover:bg-[#3a6be6] transition-colors`}
     onClick={() => router.push('/dashboard')}>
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