// "use client";

// import { useContext } from 'react';
// import { TeamContext } from "../layout"
// import { useRouter } from "next/navigation";

// export default function AssignRoles() {
//     const { teamMembers } = useContext(TeamContext);

//     const roles = ["Admin", "Team Member", "Viewer"];
//     const router = useRouter();

//     console.log("Team Members:", teamMembers);

//     return (
//         <div className="flex justify-center py-2">
//             <div className="flex flex-col gap-2 mt-4">
//                 <h1>Assign Roles Page</h1>
//                 {teamMembers.map((member) => (
//                     <div key={member} className = "flex flex-row">
//                         <div className="p-2 border rounded-xl border-gray-300 bg-gray-50 mb-2 text-stone-800 text-center">
//                             {member}
//                         </div>
//                         <select className="ml-4 p-2 border border-gray-300 rounded-xl bg-gray-50" 
//                         defaultValue="Team Member">
//                             {roles.map((role) => (
//                                 <option key={role} value={role}>{role}</option>
//                             ))  }
//                         </select>
//                     </div>
//                 )) }

//                 <button className="bg-blue-400 text-slate-950 font-bold py-2 px-5 rounded-md mt-4"
//                     onClick={() => router.push("/kanban-board")}>
//                     Create Project  
//                     </button>
//             </div>
//         </div>
//     )
// }
