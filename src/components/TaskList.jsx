import React, { useState } from "react";
import TaskItem from "./TaskItem";

const TaskList = () => {
  const [tasks, setTasks] = useState([
    { taskName: "Finish Homework", isCompleted: false },
    { taskName: "Clean Room", isCompleted: false },
    { taskName: "Buy Groceries", isCompleted: true },
  ]);

  const markTaskAsCompleted = (taskIndex) => {
    const updatedTasks = [...tasks];
    updatedTasks[taskIndex].isCompleted = true;
    setTasks(updatedTasks); // Update state with the new task list
  };

  return (
    <div className="task-list">
      <h2>Task List</h2>
      {tasks.map((task, index) => (
        <TaskItem
          key={index}
          taskName={task.taskName}
          isCompleted={task.isCompleted}
          onMarkComplete={() => markTaskAsCompleted(index)}
        />
      ))}
    </div>
  );
};

export default TaskList;