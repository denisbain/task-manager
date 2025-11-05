import { Stack } from "expo-router";
import { TaskProvider } from "./context/TasksContext";
import "./global.css";

export default function RootLayout() {
  return (
    <TaskProvider>
      <Stack />
    </TaskProvider>
  );
}
