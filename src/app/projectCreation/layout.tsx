'use client'
import { createContext, useState } from 'react'

export const TeamContext = createContext<{ 
  //type definition for context variables
  teamMembers: string[]
  setTeamMembers: (members: string[]) => void  
  //the context will hold an array of team member and a function to update it 
}>({ 
  teamMembers: [], 
  setTeamMembers: () => {} 
  //default values
});

export default function ProjectFlowLayout({ 
  children 
}: { 
  children: React.ReactNode 
}) {
  const [teamMembers, setTeamMembers] = useState<string[]>([]) //state variable shared through context
  
  return (
    //automatically provide the context to all child components
    <TeamContext.Provider value={{ teamMembers, setTeamMembers }}>
      {children}
    </TeamContext.Provider>
  )
}
