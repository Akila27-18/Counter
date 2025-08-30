
import React from "react";

const TaskItem = ({ taskName, isCompleted, onMarkComplete }) => {
  return (
    <div className="task-item">
      <p>
        {taskName}{" "}
        {isCompleted ? (
          <span style={{ color: "green" }}>✔️</span>
        ) : (
          <span style={{ color: "red" }}>❌</span>
        )}
      </p>
      {!isCompleted && (
        <button onClick={onMarkComplete}>Mark as Done</button>
      )}
    </div>
  );
};

export default TaskItem;
