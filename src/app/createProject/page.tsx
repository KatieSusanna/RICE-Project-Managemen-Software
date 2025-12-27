'use client'
import { useState } from "react"

export default function CreateProject() {

    const [input, setInput] = useState("");
    const [teamMembers, setTeamMembers] = useState<string[]>([]);

   
    const teamOptions = [
        "Alice Johnson",
        "Bob Smith"]

    const filteredOptions = teamOptions.filter(option =>option.toLowerCase().includes(input.toLowerCase()) && !teamMembers.includes(option));
    console.log(filteredOptions);

    return (
        <div className = {`flex flex-col justify-center items-center h-full gap-4`}>
            <h1 className={`text-3xl font-bold pt-5`}>Create Project</h1>
             <input 
            id = "projectTitle"
            type = "text"
            placeholder="Project Title" 
            className={`w-[400px] p-4 text-gray-900 border border-gray-300 rounded-xl bg-gray-50 text-base focus:ring-blue-500 focus:border-cyan-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500`}
        />
        <input 
        id = "projectDescription"
        type = "text"
        placeholder="Project Description" 
        className={`w-[400px] p-4 text-gray-900 border border-gray-300 rounded-xl bg-gray-50 text-base focus:ring-blue-500 focus:border-cyan-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500`}
    />
        <div>
          <input 
        id = "projectTeamMembers"
        placeholder="Add Team Members" 
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className={`w-[400px] p-4 text-gray-900 border border-gray-300 rounded-xl bg-gray-50 text-base focus:ring-blue-500 focus:border-cyan-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500`}
    />
        {input && (
            <ul>
                {filteredOptions.map((option) => (
                    <li 
                    key={option} 
                    
                    onClick={() => {setTeamMembers([...teamMembers, option]); setInput("")}} >{option}</li> ))
                }
            
            </ul>) }    
    </div>
    

    

     <div className = {`flex flex-column items-center pt-5`}>

     <button
     className={`bg-blue-400 text-slate-950 font-bold py-2 px-5 rounded-md `}>
        Create Project 
     </button>
     </div>
        </div>
    )
}