import BacklogTask from "./components/backlogTask";

export default function Backlog() { 
    const tasks = [
  "Set up project structure",
  "Configure CI/CD pipeline",
  "Implement user authentication",
  "Design database schema",
  "Build REST API endpoints",
  "Create frontend UI components",
  "Integrate API with frontend",
  "Write unit and integration tests",
  "Set up logging and monitoring",
  "Prepare deployment configuration"
];

   return (
  <div>
    <h1>Sprint Backlog</h1>

    {tasks.map((task, index) => (
      <BacklogTask key={index} taskTitle={task} />
    ))}

    <h1>Product Backlog</h1>
       {tasks.map((task, index) => (
      <BacklogTask key={index} taskTitle={task} />
    ))}
  </div>
);

}