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
                // Custom user-friendly error messages
                if (data?.error?.toLowerCase().includes('email')) {
                    setErrorMessage('This email is already registered. Please use a different email or log in.');
                } else if (data?.error?.toLowerCase().includes('password')) {
                    setErrorMessage('Your password does not meet the requirements. Please try a stronger password.');
                } else if (data?.error?.toLowerCase().includes('confirm')) {
                    setErrorMessage('Passwords do not match. Please confirm your password.');
                } else if (data?.error) {
                    setErrorMessage(data.error);
                } else {
                    setErrorMessage('Something went wrong. Please check your details and try again.');
                }
            }
        } catch {
            setErrorMessage('Unable to connect to the server. Please check your internet connection and try again.');
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <div className={`flex flex-col justify-center items-center h-full gap-8`}>
        <h1 className="text-4xl font-bold text-slate-900 dark:text-[#E0E0E0] pt-3">Create Profile</h1>
       
        <div className="flex flex-col gap-4 mb-0">
        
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
     onClick={() => handleSubmit()}>
          {isSubmitting ? 'Creating Profile...' : 'Create Profile'}
     </button>

      <p className="pt-1 text-slate-900 dark:text-[#E0E0E0] py-2">
        Already have an account?{" "}
        <Link href="/login" className="text-blue-500 underline">
            Login here!
        </Link>
    </p>

     </div>
    )
}


