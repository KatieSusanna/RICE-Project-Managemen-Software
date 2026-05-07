'use client'
import { useState, useContext, useEffect } from "react"
import { X } from 'lucide-react'
import { useRouter } from "next/navigation"
import { TeamContext } from "../layout"

import  InputBox  from "../../components/InputBox";


type UserRow = {
  id: number
  user_fname: string
  user_lname: string
}
  
export default function CreateProject() {

  const [userId, setUserId] = useState<string | null>(null);

  
  useEffect(() => {
    async function fetchSession() {
      try {
        const res = await fetch('/api/auth/session', { cache: 'no-store' })
        if (!res.ok) return

        const session = await res.json()
        if (session?.user?.id) {
          setUserId(String(session.user.id))
        }
      } catch (error) {
        console.error('Error fetching session:', error)
      }
    }

    async function fetchUsers() {
      try {
        const res = await fetch('/api/getUsers')
        const data: UserRow[] = await res.json()
        setTeamOptions(data)
      } catch (error) {
        console.error('Error fetching users:', error)
        setTeamOptions([])
      }
    }

    fetchSession();
    fetchUsers()
  }, [])

  function handleNext() { 
    const projectTitle = (document.getElementById("projectTitle") as HTMLInputElement).value;
    const projectDescription = (document.getElementById("projectDescription") as HTMLInputElement).value;
    
    
    if (!projectTitle.trim()) {
      setError("Project title is required");
      return;
    }
    
    if (!projectDescription.trim()) {
      setError("Project description is required");
      return;
    }
    
   
    setError("");
    setProjectTitle(projectTitle);
    setProjectDescription(projectDescription);
    router.push(`/projectCreation/metricConfig`);
    
  }


  const [input, setInput] = useState("");
  const { teamMembers, setTeamMembers } = useContext(TeamContext); //access context variables
  const { setProjectTitle } = useContext(TeamContext);
  const { setProjectDescription } = useContext(TeamContext);
  const [TeamOptions, setTeamOptions] = useState<UserRow[]>([])
  const [error, setError] = useState("");

  const [visibility, setVisibility] = useState("private");

  console.log(TeamOptions) 



  const filteredOptions = TeamOptions.filter(option => {
  const fullName = `${option.user_fname} ${option.user_lname}`.toLowerCase();
  const matchesInput = fullName.includes(input.toLowerCase());
  const notSelected = !teamMembers.includes(option.id);
  const isNotCurrentUser = option.id !== parseInt(userId || '0');
  return matchesInput && notSelected && isNotCurrentUser;
});


  const router = useRouter();

  return (
    <div className={`flex flex-col justify-center items-center h-full gap-8`}>
       <button
          className="bg-blue-400 text-slate-950 font-bold py-2 px-5 rounded-md w-fit hover:bg-blue-500 transition-colors fixed top-20 left-4 z-50"
          type="button"
          onClick={() => router.back()}
        >
          ← Back
        </button>
      <div className="flex flex-col justify-center items-center w-full max-w-md gap-6 py-6">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-[#E0E0E0] mb-2">Create Project</h1>

        <div className="flex flex-col gap-3 w-full">
          <InputBox
            id="projectTitle"
            type="text"
            placeholder="Project Title"
          />
          <InputBox
            id="projectDescription"
            type="text"
            placeholder="Project Description"
          />
          <div>
            <label className="text-sm font-semibold text-slate-700 dark:text-[#E0E0E0]">Team Members</label>
            <div className="flex flex-wrap gap-2 min-h-[32px] mt-1">
              {teamMembers.map((id) => {
                const user = TeamOptions.find(u => u.id === id);
                return (
                  <div
                    key={id}
                    className="flex items-center gap-2 bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-100 rounded-full px-3 py-1 text-sm border border-blue-200 dark:border-blue-800"
                  >
                    {user?.user_fname} {user?.user_lname}
                    <button
                      type="button"
                      className="hover:bg-blue-200 dark:hover:bg-blue-800 rounded-full p-1 transition"
                      onClick={() => setTeamMembers(teamMembers.filter((m) => m !== id))}
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                );
              })}
            </div>
            <div className="relative mt-2">
              <InputBox
                id="projectTeamMembers"
                placeholder="Add team members"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                autoComplete="off"
              />
              {input && filteredOptions.length > 0 && (
                <ul className="absolute z-10 mt-1 w-full bg-white dark:bg-[#23232a] border border-slate-200 dark:border-[#353545] rounded-lg shadow-lg max-h-40 overflow-y-auto">
                  {filteredOptions.map((option) => (
                    <li
                      key={option.id}
                      className="px-4 py-2 cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-900 transition text-slate-800 dark:text-[#E0E0E0]"
                      onClick={() => {
                        setTeamMembers([...teamMembers, option.id]);
                        setInput("");
                      }}
                    >
                      {option.user_fname} {option.user_lname}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        {error && (
          <div
            className="flex items-center gap-2 bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded text-sm max-w-md shadow-sm animate-fade-in mt-2 mx-auto"
            role="alert"
            aria-live="polite"
          >
            <svg className="w-5 h-5 text-red-500 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.054 0 1.658-1.14 1.105-2.045l-6.928-11.99c-.526-.91-1.684-.91-2.21 0l-6.928 11.99c-.553.905.051 2.045 1.105 2.045z" />
            </svg>
            <span>{error}</span>
          </div>
        )}

        <button
          className="bg-blue-400 text-slate-950 font-bold py-2 px-5 rounded-md disabled:opacity-60"
          disabled={false}
          onClick={handleNext}
        >
          Next
        </button>
      </div>
    </div>
  )
}
