import ProjectCard from "../UI/components/projectCard";
import {gowun_dodum} from "@/app/UI/fonts";
export default function Dashboard() {
    return(
        
        <div className={`flex flex-col pt-4 px-4 h-full`}>
            <h1 className={`${gowun_dodum.className} text-3xl`}>Welcome back user 👋</h1>

            <div className={`w-[400] h-[500] border border-blue-300 rounded-xl shadow-lg mt-6 ml-10`}>
                <h1 className={`ml-4 mt-4 text-xl`}>Recent Projects</h1>

                    <ProjectCard/>

            </div>

        </div>
    )
}