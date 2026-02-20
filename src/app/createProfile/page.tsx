'use client';
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CreateProfile() {

    async function handleSubmit() { 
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
        })
        const data = await response.json();
        console.log(data);

        if (response.ok) {
        console.log('User created successfully!');
        router.push('/login');
    } else {
        console.log('Error:', data.error);
    }
    }

    const router = useRouter();
    return (
        <div className={`flex flex-col justify-center items-center h-full gap-4`}>
        <h1 className={`text-3xl font-bold pt-5`}>Create Profile</h1>
       <div className={`flex flex-row justify-center items-center h gap-4 pt-5`}>
        {/* <h1 className={`text-xl `}>First Name: </h1> */}
        <input 
            id = "firstname"
            type = "text"
            placeholder="First Name" 
            className={`w-[400px] p-4 text-gray-900 border border-gray-300 rounded-xl bg-gray-50 text-base focus:ring-blue-500 focus:border-cyan-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500`}
        />
        {/* <h1 className={`text-xl `}>Surname: </h1> */}
         <input 
            id = "surname"
            type = "text"
            placeholder="Surname" 
            className={`w-[400px] p-4 text-gray-900 border border-gray-300 rounded-xl bg-gray-50 text-base focus:ring-blue-500 focus:border-cyan-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500`}
        />
     </div>
     <div className={`flex flex-row justify-center items-center h gap-4 pt-5`}>
        {/* <h1 className={`text-xl w-40`}>Email address: </h1> */}
        <input 
            id = "email"
            type = "email"
            placeholder="Email" 
            className={`w-[400px] p-4 text-gray-900 border border-gray-300 rounded-xl bg-gray-50 text-base focus:ring-blue-500 focus:border-cyan-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500`}
        />
     </div>
      <div className={`flex flex-row justify-center items-center h gap-4 pt-5`}>
        {/* <h1 className={`text-xl w-40`}>Password: </h1> */}
        <input 
            id = "password"
            type = "password"
            placeholder="Password" 
            className={`w-[400px] p-4 text-gray-900 border border-gray-300 rounded-xl bg-gray-50 text-base focus:ring-blue-500 focus:border-cyan-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500`}
        />
     </div>
     <div className={`flex flex-row justify-center items-center h gap-4 pt-5`}>
        {/* <h1 className={`text-xl w-40`}>Password Confirmation: </h1> */}
        <input 
            id = "passwordConfirm"
            type = "password"
            placeholder="Confirm Password" 
            className={`w-[400px] p-4 text-gray-900 border border-gray-300 rounded-xl bg-gray-50 text-base focus:ring-blue-500 focus:border-cyan-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500`}
        />
     </div>
     <div className = {`flex flex-column items-center pt-5`}>
     <button
     className={`bg-blue-400 text-slate-950 font-bold py-2 px-5 rounded-md `}
     onClick={() => handleSubmit()}>
        Create Profile 
     </button>
     </div>

     <h1 className="pt-5">
        Already have an account?{" "}
        <Link href="/login" className="text-blue-500 underline">
            Login here!
        </Link>
    </h1>

     </div>
     
    )
}
