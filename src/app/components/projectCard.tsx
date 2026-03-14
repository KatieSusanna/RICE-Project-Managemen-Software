import { useRouter } from "next/navigation";

type ProjectCardData = {
    project_id: number;
    project_title: string;
};

export default function ProjectCard({ project }: { project: ProjectCardData }) {
    const router = useRouter();

    return (
        <div 
            className="w-[375px] p-4 bg-slate-100 rounded-md text-center text-slate-500 ml-3 mt-3 mb-3 shadow-sm cursor-pointer"
            onClick={() => router.push(`/project/${encodeURIComponent(project.project_title)}`)}
        >
            <h1>{project.project_title}</h1>
        </div>
    )
}   