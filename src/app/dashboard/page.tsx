'use client'

import ProjectCard from "../UI/components/projectCard";
import TaskCard from "../UI/components/taskCard";
import {gowun_dodum} from "@/app/UI/fonts";
import { useRouter } from "next/navigation";

export default function Dashboard() {
    const router = useRouter();

    return(
        //full page component - vertical container
        <div className={`flex flex-col pt-4 px-4 h-full`}>
            <div className={`flex flex-row justify-between items-center`}>
            <h1 className={`${gowun_dodum.className} text-3xl`}>Welcome back user 👋</h1>
            <button className={`bg-blue-400 text-slate-950 font-bold py-2 px-5 rounded-md w-32 mt-4 text-md`}
            onClick={() => router.push("/projectCreation/createProject")}>
                Create New Project
            </button>
            </div>
            <div className={`flex flex-row gap-6 itemss-start`}>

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