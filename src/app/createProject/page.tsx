'use client'
import { useState } from "react"
import { X } from 'lucide-react'

export default function CreateProject() {

    const [input, setInput] = useState("");
    const [teamMembers, setTeamMembers] = useState<string[]>([]);
    const [organisation, setOrganisation] = useState("");


   
    const teamOptions = [
        "Alice Johnson",
        "Bob Smith"]

        const organisations = [
  { id: 1, name: "Acme Corp" },
  { id: 2, name: "Beta Industries" },
  { id: 3, name: "Gamma Labs" }
];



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

    <select
  id="organisation"
  value={organisation}
  onChange={(e) => setOrganisation(e.target.value)}
  className="w-[400px] p-4 text-gray-900 border border-gray-300 rounded-xl bg-gray-50 text-base focus:ring-blue-500 focus:border-cyan-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
>
  <option value="" disabled>Select an organisation</option>

  {organisations.map((org) => (
    <option key={org.id} value={org.id}>
      {org.name}
    </option>
  ))}
</select>


    

<div className={`w-[400px] p-4 text-gray-900 border border-gray-300 rounded-xl bg-gray-50 text-base focus:ring-blue-500 focus:border-cyan-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500`}>

    {teamMembers.map((member) => (
        <div 
            key={member} 
            className={`inline-block bg-gray-200 text-gray-800 rounded-full px-3 py-1 text-sm font-semibold mr-2 mb-2`}
        >
            {member}
            <button className='ml-2'
                onClick={() => setTeamMembers(teamMembers.filter(m => m !== member))} >
                <X className="w-3 h-3 relative top-[1px]" />
            </button>
        </div>
    ))}

    <input
        id="projectTeamMembers"
        placeholder="Add Team Members"
        value={input}
        onChange={(e) => setInput(e.target.value)}
    />

    {input && (
        <ul className="">
            {filteredOptions.map((option) => (
                <li
                    key={option}
                    onClick={() => {
                        setTeamMembers([...teamMembers, option])
                        setInput("")
                    }}
                >
                    {option}
                </li>
            ))}
        </ul>
    )}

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