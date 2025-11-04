import { useState } from "react";
import "./global.css";
const Tasks = [
  {
    id: 118836,
    title: "Clark",
    date: "2024-06-10",
    time: "10:00 AM",
    location: "Metropolis",
    description: "Save the city from impending doom.",
  },
  {
    id: 118837,
    title: "Bruce",
    date: "2024-06-11",
    time: "9:00 PM",
    location: "Gotham",
    description: "Patrol the streets and fight crime.",
  },
];

export default function Index() {
  const [tasks, setTasks] = useState(Tasks);

  function handleAddTask(newTask) {
    setTasks([...tasks, newTask]);
  }

  function handleDeleteTask(taskId) {
    setTasks(tasks.filter((task) => task.id !== taskId));
  }

  return (
    <div className="app">
      <TaskList onDelete={handleDeleteTask} tasks={tasks} />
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
    <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
      {children}
    </button>
  );
}
