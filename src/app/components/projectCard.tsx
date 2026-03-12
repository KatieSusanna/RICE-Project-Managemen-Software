export default function ProjectCard({ project }: { project: any }) {
   
    return (
        <div className={`w-[375] p-4 bg-slate-100 rounded-md text-center text-slate-500 ml-3 mt-3 mb-3 shadow-sm`}
        onClick={() => window.location.href = `/project/${project.project_title}`}>
            <h1 className={``}>{project.project_title}</h1>
            <h1 className={``}> </h1>
        </div>
    )
}   