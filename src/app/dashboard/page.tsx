'use client';
import ProjectCard from "../components/projectCard";
import TaskCard from "../components/taskCard";
import {gowun_dodum} from "@/app/UI/fonts";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
// import { getUserById } from "@/app/lib/data"; 

type Project = {
    project_id: number;
    project_title: string;
};




export default function Dashboard() {
    const router = useRouter();
    const [projects, setProjects] = useState<Project[]>([]);
    const [user, setUser] = useState<String | null>(null);

    useEffect(() => {
        async function fetchProjects() {
            try {
                const res = await fetch('/api/getProjects');
                const data: Project[] = await res.json();
                setProjects(data);
            } catch (error) {
                console.error('Error fetching projects:', error);
            }
        }

        fetchProjects();
        
        
    }, []);

    useEffect(() => { 
        async function fetchUser() {
            try {
                const res = await fetch('/api/getUserById');
                const data = await res.json();
                console.log('Fetched user data:', data);
                if (data && 'user_fname' in data && 'user_lname' in data) {
                    setUser(data.user_fname + ' ' + data.user_lname);
                } else {
                    setUser(null);
                }
            } catch (error) {
                console.error('Error fetching user data:', error);
            }
        }

        fetchUser();
    }, []);

    return(
        //full page component - vertical container
        <div className={`flex flex-col pt-4 px-4 h-full`}>
            <div className={`flex flex-row justify-between items-center`}>
            <h1 className={`${gowun_dodum.className} text-3xl`}>Welcome back {user || 'user'}👋</h1>
            <button className={`bg-blue-400 text-slate-950 font-bold py-2 px-5 rounded-md w-32 mt-4 text-md`}
            onClick={() => router.push("/projectCreation/createProject")}>
                Create New Project
            </button>
            </div>
            <div className={`flex flex-row gap-6 items-start`}>

            {/* recent projects component */}
            <div className={`w-[400px] border border-blue-300 rounded-xl shadow-lg mt-6 ml-10 mb-6`}>
                <h2 className={`ml-4 mt-4 text-xl`}>Recent Projects</h2>

                    {projects.map((project) => (
                        <ProjectCard key={project.project_id} project={project} />
                    ))}
            </div>
        
            {/* open tasks component */}
            <div className={`border border-blue-300 rounded-xl shadow-lg mt-6 ml-10`}>
                <h2 className={`ml-4 mt-4 text-xl`}>Your Current tasks</h2> 
                <div className={`flex flex-row`}>

                    <TaskCard/>
                    <TaskCard/>
                    <TaskCard/>


                </div>

            </div>

        </div>

        </div>
    )
}