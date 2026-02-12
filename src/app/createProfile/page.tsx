'use client';
import Link from "next/link";
import { useRouter } from "next/navigation";
import InputBox from "../components/InputBox";

export default function CreateProfile() {
    const router = useRouter();
    return (
        <div className={`flex flex-col justify-center items-center h-full gap-8`}>
        <h1 className="text-4xl font-bold text-slate-900dark:text-[#E0E0E0]">Create Profile</h1>
       
        <div className="flex flex-col gap-4">
        
        <InputBox
            id = "firstname"
            type = "text"
            placeholder="First Name" 
        />
        
         <InputBox
            id = "surname"
            type = "text"
            placeholder="Surname" 
        />
     
        <InputBox
            id = "email"
            type = "email"
            placeholder="Email" 
        />
      
        <InputBox
            id = "password"
            type = "password"
            placeholder="Password" 
        />
     
        <InputBox
            id = "passwordConfirm"
            type = "password"
            placeholder="Confirm Password" 
        />
     </div>

     <button
     className={`bg-[#356afd] hover:bg-[#2858d4] text-white font-bold py-2 px-5 rounded-md dark:bg-[#4a7bff] dark:hover:bg-[#3a6be6] transition-colors`}
     onClick={() => router.push("/login")}>
        Create Profile 
     </button>

     <p className="pt-1 text-slate-900dark:text-[#E0E0E0]">
        Already have an account?{" "}
        <Link href="/login" className="text-blue-500 underline">
            Login here!
        </Link>
    </p>

     </div>
    )
}


