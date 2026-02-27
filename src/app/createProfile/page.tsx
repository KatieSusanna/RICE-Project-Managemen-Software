'use client';
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import InputBox from "../components/InputBox";

export default function CreateProfile() {
    const router = useRouter();
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function handleSubmit() {
        setErrorMessage(null);
        setIsSubmitting(true);

        try {
            const response = await fetch(`/api/createUser`, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    firstName: (document.getElementById("firstname") as HTMLInputElement).value,
                    surname: (document.getElementById("surname") as HTMLInputElement).value,
                    email: (document.getElementById("email") as HTMLInputElement).value,
                    password: (document.getElementById("password") as HTMLInputElement).value,
                    passwordConfirm: (document.getElementById("passwordConfirm") as HTMLInputElement).value,
                }),
            });

            const data = await response.json();

            if (response.ok) {
                router.push('/login');
            } else {
                setErrorMessage(data?.error ?? 'Something went wrong. Please try again.');
            }
        } catch {
            setErrorMessage('Unable to connect. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <div className={`flex flex-col justify-center items-center h-full gap-8`}>
        <h1 className="text-4xl font-bold text-slate-900 dark:text-[#E0E0E0]">Create Profile</h1>
       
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

      {errorMessage && (
          <p className="text-red-500 text-sm" role="alert" aria-live="polite">
                {errorMessage}
          </p>
      )}

     <button
      className={`bg-blue-400 text-slate-950 font-bold py-2 px-5 rounded-md disabled:opacity-60`}
      disabled={isSubmitting}
     onClick={() => handleSubmit()}>
          {isSubmitting ? 'Creating Profile...' : 'Create Profile'}
     </button>

      <p className="pt-1 text-slate-900 dark:text-[#E0E0E0]">
        Already have an account?{" "}
        <Link href="/login" className="text-blue-500 underline">
            Login here!
        </Link>
    </p>

     </div>
    )
}


