"use client";

import { useSearchParams } from "next/navigation";

export default function AssignRoles() {
    const searchParams = useSearchParams();
    const teamMembersParam = searchParams.get("members"); 
    const teamMembers: string[] = teamMembersParam ? JSON.parse(decodeURIComponent(teamMembersParam)) : [];

    const roles = ["Admin", "Team Member", "Viewer"];

    console.log("Team Members:", teamMembers);

    return (
        <div className="flex justify-center py-2">
            

<div className="flex flex-col gap-2 mt-4">
    <h1>Assign Roles Page</h1>
            {teamMembers.map((member) => (
                <div className = "flex flex-row">
                <div key={member} className="p-2 border rounded-xl border-gray-300 bg-gray-50 mb-2 text-stone-800 text-center">
                    {member}
                </div>
                <select className="ml-4 p-2 border border-gray-300 rounded-xl bg-gray-50" 
                defaultValue="Team Member">
                    {roles.map((role) => (
                        <option key={role} value={role}>{role}</option>
                    ))  }
                </select>
                </div>
            )) }
        </div>
        </div>
    )
}
