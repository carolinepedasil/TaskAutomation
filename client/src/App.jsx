import React from "react";
import TaskForm from "./components/TaskForm.jsx";
import TaskList from "./components/TaskList.jsx";

export default function App() {
  return (
    <div className="container">
      <h1>Task Manager</h1>
      <p className="small">
        This simple web app lets you <b>create</b>, <b>view</b>, <b>update</b>, and <b>delete</b> tasks.  
      </p>
      <TaskForm />
      <TaskList />
    </div>
  );
}
