"use client";

import { useSearchParams } from "next/navigation";

export default function AssignRoles() {
    const searchParams = useSearchParams();
    const teamMembersParam = searchParams.get("members"); 
    const teamMembers: string[] = teamMembersParam ? JSON.parse(decodeURIComponent(teamMembersParam)) : [];

    console.log("Team Members:", teamMembers);
}
