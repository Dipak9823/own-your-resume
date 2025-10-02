import React, { useState } from "react";
import DivInput from "../inputField/divInput";
import "./taskManager.css";

interface TaskManagerProps {
  tasks: string[];
  handleTaskInputChange: (index: number | null, value: string) => void;
}

const TaskManager: React.FC<TaskManagerProps> = ({
  tasks,
  handleTaskInputChange,
}) => {
  const [taskInput, setTaskInput] = useState("");

  const handleKeyPress = (e: React.KeyboardEvent<HTMLDivElement>) => {
    console.log("tasks are", tasks);

    if (e.key === "Enter") {
      e.preventDefault();
      if (taskInput.trim()) {
        handleTaskInputChange(null, taskInput);
        setTaskInput("");
      }
    }
  };

  return (
    <div className="task-list">
      {tasks.map((task, index) => (
        <div key={index} className="task-item">
          <div className="task-content">
            {task.length > 0 && (
              <DivInput
                value={task}
                onChange={(value) => handleTaskInputChange(index, value)}
                placeholder="Enter a Task"
              />
            )}
          </div>
        </div>
      ))}
      <div className="task-input">
        <DivInput
          placeholder="Enter a task"
          onChange={(value) => setTaskInput(value)}
          value={taskInput}
          onKeyPress={handleKeyPress}
        />
      </div>
    </div>
  );
};

export default TaskManager;
