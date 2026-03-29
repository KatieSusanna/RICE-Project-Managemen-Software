import BacklogTask from "./components/backlogTask";

export default function Backlog() {
  const sprintTasks = [
    "Set up project structure",
    "Configure CI/CD pipeline",
    "Implement user authentication",
    "Design database schema",
    "Build REST API endpoints",
  ];
  const productTasks = [
    "Create frontend UI components",
    "Integrate API with frontend",
    "Write unit and integration tests",
    "Set up logging and monitoring",
    "Prepare deployment configuration",
  ];

  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)] px-0 sm:px-8 py-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">Backlog</h1>
        <section className="mb-10">
          <div className="flex items-center mb-4">
            <span className="h-8 w-1 bg-blue-400 rounded-full mr-3"></span>
            <h2 className="text-2xl font-semibold">Sprint Backlog</h2>
          </div>
          <div className="flex flex-col gap-3">
            {sprintTasks.map((task, index) => (
              <BacklogTask key={index} taskTitle={task} />
            ))}
          </div>
        </section>
        <section>
          <div className="flex items-center mb-4">
            <span className="h-8 w-1 bg-fuchsia-400 rounded-full mr-3"></span>
            <h2 className="text-2xl font-semibold">Product Backlog</h2>
          </div>
          <div className="flex flex-col gap-3">
            {productTasks.map((task, index) => (
              <BacklogTask key={index} taskTitle={task} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}