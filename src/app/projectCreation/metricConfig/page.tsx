'use client'
import InputBox from "../../components/InputBox";
import { TeamContext } from "../layout"
import { useContext } from "react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function MetricConfiguration() { 
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const projectTitle = useContext(TeamContext).projectTitle;
  const projectDescription = useContext(TeamContext).projectDescription;
  const teamMembers = useContext(TeamContext).teamMembers;  
  const router = useRouter();
   

    async function createProject() { 

        const reachDescription = (document.getElementById("reachDescription") as HTMLInputElement).value;
        const impactDescription = (document.getElementById("impactDescription") as HTMLInputElement).value;
        const confidenceDescription = (document.getElementById("confidenceDescription") as HTMLInputElement).value;
        const effortDescription = (document.getElementById("effortDescription") as HTMLInputElement).value;
        

        setErrorMessage(null);
        setIsSubmitting(true);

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
                  effortDescription,
              })
          });

          const data = await response.json();
          if (response.ok) {
              
              router.push("/project/" + projectTitle);
          } else {
              setErrorMessage(data?.error ?? 'Something went wrong. Please try again.');
          }
        } catch (error) {
            console.error("Error creating project:", error);
            setErrorMessage("Failed to create project. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    }
    
    return ( 
        <div className="flex justify-center py-2">
            <div className="flex flex-col gap-2 mt-4">
                {/* Reach, Impact, confidence, effort */}
                
                <h1 className = "text-3xl font-bold text-slate-900 dark:text-[#E0E0E0] mb-2">Metric Definition</h1>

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

                         {errorMessage && (
                            <div
                              className="flex items-center gap-2 bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded text-sm max-w-md shadow-sm animate-fade-in mt-2 mx-auto"
                              role="alert"
                              aria-live="polite"
                            >
                              <svg className="w-5 h-5 text-red-500 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.054 0 1.658-1.14 1.105-2.045l-6.928-11.99c-.526-.91-1.684-.91-2.21 0l-6.928 11.99c-.553.905.051 2.045 1.105 2.045z" />
                              </svg>
                              <span>{errorMessage}</span>
                            </div>
                          )}
                        
                      </section>

                      

                      

                       <button className="bg-blue-400 text-slate-950 font-bold py-2 px-5 rounded-md mt-4"
                        disabled={isSubmitting}
                        onClick={() => createProject()}
                        >
                        {isSubmitting ? 'Creating Project...' : 'Create Project'}
                        
                       </button>



            </div>
        </div>
    )
}