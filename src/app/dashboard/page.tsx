import ProjectCard from "../UI/components/projectCard";
import TaskCard from "../UI/components/taskCard";
import {gowun_dodum} from "@/app/UI/fonts";
export default function Dashboard() {
    return(
        //full page component - vertical container
        <div className={`flex flex-col pt-4 px-4 h-full`}>
            
            <h1 className={`${gowun_dodum.className} text-3xl`}>Welcome back user 👋</h1>
            <div className={`flex flex-row gap-6 items-start`}>

            {/* recent projects component */}
            <div className={`w-[400px] border border-blue-300 rounded-xl shadow-lg mt-6 ml-10`}>
                <h1 className={`ml-4 mt-4 text-xl`}>Recent Projects</h1>

                    <ProjectCard/>
                    <ProjectCard/>
                    <ProjectCard/>

            </div>
        
            {/* open tasks component */}
            <div className={`border border-blue-300 rounded-xl shadow-lg mt-6 ml-10`}>
                <h1 className={`ml-4 mt-4 text-xl`}> Your Current tasks </h1> 
                <div className={`flex flex row`}>

                    <TaskCard/>
                    <TaskCard/>
                    <TaskCard/>


                </div>


            </div>




        </div>






        </div>
    )
}