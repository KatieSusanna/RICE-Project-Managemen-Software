'use client'
import { createContext, useState } from 'react'


export const TeamContext = createContext<{ 
  //type definition for context variables
  teamMembers: number[]
  setTeamMembers: (members: number[]) => void 
  projectTitle: string
  setProjectTitle: (title: string) => void
  projectDescription: string
  setProjectDescription: (description: string) => void
}>({  
  //the context will hold an array of team member and a function to update it 
  teamMembers: [], 
  setTeamMembers: () => {},
  projectTitle: "",
  setProjectTitle: () => {},
  projectDescription: "",
  setProjectDescription: () => {}
  //default values
});

export default function ProjectFlowLayout({ 
  children 
}: { 
  children: React.ReactNode 
}) {
  const [teamMembers, setTeamMembers] = useState<number[]>([]) //state variable shared through context
  const [projectTitle, setProjectTitle] = useState("") //state variable for project title, also shared through context
  const [projectDescription, setProjectDescription] = useState("") 
  return (
    //automatically provide the context to all child components
    <TeamContext.Provider value={{ teamMembers, setTeamMembers, projectTitle, setProjectTitle, projectDescription, setProjectDescription }}>
      {children}
    </TeamContext.Provider>
  )
}
