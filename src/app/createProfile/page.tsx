'use client';
import Link from "next/link";
import { useRouter } from "next/navigation";
import InputBox from "../components/InputBox";

export default function CreateProfile() {
    const router = useRouter();
    return (
        <div className={`flex flex-col justify-center items-center h-full gap-4`}>
        <h1 className="text-3xl font-bold pt-5 text-slate-900dark:text-[#E0E0E0]">Create Profile</h1>
       <div className={`flex flex-row justify-center items-center h gap-4 pt-5`}>
        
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
     </div>
     <div className={`flex flex-row justify-center items-center h gap-4 pt-5`}>
        
        <InputBox
            id = "email"
            type = "email"
            placeholder="Email" 
        />
     </div>
      <div className={`flex flex-row justify-center items-center h gap-4 pt-5`}>
       
        <InputBox
            id = "password"
            type = "password"
            placeholder="Password" 
        />
     </div>
     <div className={`flex flex-row justify-center items-center h gap-4 pt-5`}>
        
        <InputBox
            id = "passwordConfirm"
            type = "password"
            placeholder="Confirm Password" 
        />
     </div>
     <div className = {`flex flex-column items-center pt-5`}>
     <button
     className={`bg-[#356afd] text-slate-950 font-bold py-2 px-5 rounded-md `}
     onClick={() => router.push("/login")}>
        Create Profile 
     </button>
     </div>

     <h1 className="pt-5 text-slate-900dark:text-[#E0E0E0]">
        Already have an account?{" "}
        <Link href="/login" className="text-blue-500 underline">
            Login here!
        </Link>
    </h1>

     </div>
     
    )
}
