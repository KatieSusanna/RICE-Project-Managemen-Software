import InputBox from "../../components/InputBox";
import { useRouter } from "next/navigation";

export default function MetricConfiguration() { 
    const router = useRouter();

    function createProject() { 
        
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
                        onClick={() => router.push("/kanban-board")}>
                        Create Project  
                        {/* eventually this is where the createproject function will be called which will then call the api */}
                        </button>



            </div>
        </div>
    )
}