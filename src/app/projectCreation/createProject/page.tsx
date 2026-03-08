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
    <div className="flex justify-center py-2    ">
      <div className="w-[480px] shadow-sm rounded-2xl p-8 flex flex-col gap-10">

        <h1 className="text-3xl font-bold text-center">Create Project</h1>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}
        
        <section className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700">Project Title</label>
            <InputBox
              id="projectTitle"
              type="text"
              placeholder="Project Title"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-gray-700">Project Description</label>
            <InputBox
              id="projectDescription"
              type="text"
              placeholder="Project Description"
            />
          </div>
        </section>

        <section className="flex flex-col gap-3">
          <label className="text-sm font-medium text-gray-700">Team Members</label>

          <div className="flex flex-wrap gap-2">
            {teamMembers.map((id) => {
              const user = TeamOptions.find(u => u.id === id);
              return (
                <div
                  key={id}
                  className="flex items-center gap-2 bg-gray-200 text-gray-800 rounded-full px-3 py-1 text-sm"
                >
                  {user?.user_fname} {user?.user_lname}
                  <button
                    onClick={() =>
                      setTeamMembers(teamMembers.filter((m) => m !== id))
                    }
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              );
            })}
          </div>

          <InputBox
            id="projectTeamMembers"
            placeholder="Add team members"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          {input && (
        <ul className="">
            {filteredOptions.map((option) => (
              
                <li
                    key={option.id}
                    onClick={() => {
                        setTeamMembers([...teamMembers, option.id])
                        console.log(teamMembers)
                        setInput("")
                    }}
                >
                    {option.user_fname} {option.user_lname}
                </li>
            ))}
        </ul>
    )}
        </section>

        
        <section className="flex flex-col gap-3">
          <label className="text-sm font-medium text-gray-700">Visibility</label>

          <div className="flex flex-col gap-3">

            {[
              {
                key: "private",
                title: "Private",
                desc: "Only project members can see this project."
              },
              {
                key: "public",
                title: "Public",
                desc: "Visible to all users on the platform."
              }
            ].map((item) => (
              <label
                key={item.key}
                className={`rounded-xl p-4 cursor-pointer flex items-start gap-3 border transition 
                  ${
                    visibility === item.key
                      ? "border-blue-400 bg-blue-50 ring-2 ring-blue-300"
                      : "border-gray-300 bg-gray-50"
                  }`}
              >
                <InputBox
                  type="radio"
                  name="visibility"
                  value={item.key}
                  checked={visibility === item.key}
                  onChange={() => setVisibility(item.key)}
                  className="hidden"
                />

                <span
                  className={`w-4 h-4 rounded-full border flex items-center justify-center mt-1
                    ${
                      visibility === item.key
                        ? "border-blue-500"
                        : "border-gray-400"
                    }`}
                >
                  {visibility === item.key && (
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  )}
                </span>

                <div>
                  <div className="font-medium text-gray-900">{item.title}</div>
                  <div className="text-sm text-gray-600">{item.desc}</div>
                </div>
              </label>
            ))}
          </div>
        </section>

        
        <div className="flex justify-end">
          <button className="bg-blue-400 text-slate-950 font-bold py-2 px-6 rounded-xl"
            onClick={() => handleNext()}>
            Next
          </button>
        </div>
      </div>
    </div>
  )
}
