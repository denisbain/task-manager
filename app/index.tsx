import { Link } from "expo-router";
import { useTaskContext } from "./context/TasksContext";
import "./global.css";

export default function Index() {
  const { tasks, DeleteTask } = useTaskContext();

  return (
    <div className="app">
      <TaskList tasks={tasks} onDelete={DeleteTask} />
      <Button> Add Task </Button>
    </div>
  );
}

function TaskList({ tasks, onDelete }) {
  return (
    <ul>
      {tasks.map((task) => (
        <TaskItem onDelete={onDelete} task={task} key={task.id} />
      ))}
    </ul>
  );
}

function TaskItem({ task, onDelete }) {
  return (
    <li className="bg-white m-4 p-4 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-2">{task.title}</h2>
      {task.date && task.time && (
        <p className="text-gray-600">
          {task.date} at {task.time}
        </p>
      )}
      {task.location && (
        <p className="text-gray-600">Location: {task.location}</p>
      )}
      {task.description && <p className="mt-2">{task.description}</p>}
      <button
        onClick={() => onDelete(task.id)}
        className="mt-4 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
      >
        Delete
      </button>
      <button className="mt-4 ml-2 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
        Edit
      </button>
    </li>
  );
}

function Button({ children }) {
  return (
    <Link href="/profile/addtask">
      <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
        {children}
      </button>
    </Link>
  );
}
