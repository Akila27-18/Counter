// src/App.js
import React from "react";
import TaskList from "./components/TaskList";
import "./App.css"; // Add this line

const App = () => {
  return (
    <div className="app">
      <h1>Task Manager</h1>
      <TaskList />
    </div>
  );
};

export default App;
