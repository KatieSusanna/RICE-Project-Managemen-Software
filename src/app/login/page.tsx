'use client';
import Link from "next/link";
import {gowun_dodum} from "@/app/UI/fonts";
import { useRouter } from "next/navigation";
import { useThemeMount } from "@/hooks/useThemeMount";
export default function Login() {
    const router = useRouter();
    const { theme, mounted } = useThemeMount();
    
    const inputClasses = mounted && theme === 'dark'
      ? `w-[400px] p-4 bg-gray-700 border-gray-600 placeholder-gray-400 text-white focus:ring-blue-500 focus:border-blue-500 border rounded-xl text-base`
      : `w-[400px] p-4 text-gray-900 border border-gray-300 rounded-xl bg-gray-50 text-base focus:ring-blue-500 focus:border-cyan-500`;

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
            className={inputClasses}
        />
     </div>
     <div>
         <input 
            id = "password"
            type = "password"
            placeholder="Password" 
            className={inputClasses}   
        />
     </div>
    
     <button
     className={`bg-blue-400 text-slate-950 font-bold py-2 px-5 rounded-md`}
     onClick={() => router.push('/dashboard')}>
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