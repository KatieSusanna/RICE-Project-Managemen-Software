'use client'
import { createContext, useState } from 'react'

export const TeamContext = createContext<{ 
  teamMembers: string[]
  setTeamMembers: (members: string[]) => void 
}>({ 
  teamMembers: [], 
  setTeamMembers: () => {} 
});

export default function ProjectFlowLayout({ 
  children 
}: { 
  children: React.ReactNode 
}) {
  const [teamMembers, setTeamMembers] = useState<string[]>([])
  
  return (
    <TeamContext.Provider value={{ teamMembers, setTeamMembers }}>
      {children}
    </TeamContext.Provider>
  )
}
