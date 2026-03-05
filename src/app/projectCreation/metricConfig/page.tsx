'use client'
import InputBox from "../../components/InputBox";

import { TeamContext } from "../layout"
import { useContext } from "react";
import { useRouter } from "next/navigation";

export default function MetricConfiguration() { 
  const projectTitle = useContext(TeamContext).projectTitle;
  const projectDescription = useContext(TeamContext).projectDescription;
  const teamMembers = useContext(TeamContext).teamMembers;  
  const router = useRouter();
   
  console.log(teamMembers)

    async function createProject() { 

        const reachDescription = (document.getElementById("reachDescription") as HTMLInputElement).value;
        const impactDescription = (document.getElementById("impactDescription") as HTMLInputElement).value;
        const confidenceDescription = (document.getElementById("confidenceDescription") as HTMLInputElement).value;
        const effortDescription = (document.getElementById("effortDescription") as HTMLInputElement).value;

        try {
          const response = await fetch(`/api/createProject`, {
              method: "POST",
              headers: {
                  'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                  projectTitle,
                  projectDescription,
                  teamMembers,
                  reachDescription,
                  impactDescription,
                  confidenceDescription,
                  effortDescription
              })
          });
          if (response.ok) {
              alert('Project created successfully!');
              router.push('/dashboard');
          }
        } catch (error) {
            console.error("Error creating project:", error);
        }
    }
    
    return ( 
        <div className="flex justify-center py-2">
            <div className="flex flex-col gap-2 mt-4">
                {/* Reach, Impact, confidence, effort */}
                
                <h1>Metric Configuration Page</h1>

              <section className="flex flex-col gap-4">
                        <div className="flex flex-col gap-2">
                          <label className="text-sm font-medium text-gray-700">Reach</label>
                          <InputBox
                            id="reachDescription"
                            type="text"
                            placeholder="Reach Description"
                          />
                        </div>
              
                        <div className="flex flex-col gap-2">
                          <label className="text-sm font-medium text-gray-700">Impact</label>
                          <InputBox
                            id="impactDescription"
                            type="text"
                            placeholder="Impact Description"
                          />
                        </div>

                         <div className="flex flex-col gap-2">
                          <label className="text-sm font-medium text-gray-700">Confidence</label>
                          <InputBox
                            id="confidenceDescription"
                            type="text"
                            placeholder="Confidence Description"
                          />
                        </div>

                         <div className="flex flex-col gap-2">
                          <label className="text-sm font-medium text-gray-700">Effort</label>
                          <InputBox
                            id="effortDescription"
                            type="text"
                            placeholder="Effort Description"
                          />
                        </div>
                      </section>

                       <button className="bg-blue-400 text-slate-950 font-bold py-2 px-5 rounded-md mt-4"
                        onClick={() => createProject()}>
                        Create Project
                        {/* eventually this is where the createproject function will be called which will then call the api */}
                       </button>



            </div>
        </div>
    )
}