import { useRouter } from "expo-router";
import { useState } from "react";
import { useTaskContext } from "../context/TasksContext";

export default function AddTaskPage() {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const { tasks, AddTask } = useTaskContext();
  const router = useRouter();

  function handleSubmit(e) {
    e.preventDefault();

    const id = crypto.randomUUID();
    const newTask = {
      id,
      title,
      date,
      time,
      location,
      description,
    };
    AddTask(newTask);
    router.replace("/");
    console.log("Task added:", newTask);
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Add New Task</h1>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Task title"
        className="border p-2 rounded w-full mb-2"
      />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="border p-2 rounded w-full mb-2"
      />
      <input
        type="time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
        className="border p-2 rounded w-full mb-2"
      />
      <input
        type="text"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        placeholder="Location"
        className="border p-2 rounded w-full mb-2"
      />
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Description"
        className="border p-2 rounded w-full mb-4"
      />
      <button
        onClick={handleSubmit}
        className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
      >
        Save
      </button>
    </div>
  );
}
