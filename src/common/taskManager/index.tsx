import React, { useState } from "react";
import DivInput from "../inputField/divInput";
import { resumeFieldLimits } from "../../validation/resume";
import "./taskManager.css";

interface TaskManagerProps {
  tasks?: string[];
  handleTaskInputChange?: (index: number | null, value: string) => void;
  editable?: boolean;
  maxLength?: number;
}

const TaskManager: React.FC<TaskManagerProps> = ({
  tasks = [],
  handleTaskInputChange,
  editable = false,
  maxLength = resumeFieldLimits.workExperience.task,
}) => {
  const [taskInput, setTaskInput] = useState("");

  const handleKeyPress = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (taskInput.trim() && handleTaskInputChange) {
        handleTaskInputChange(null, taskInput);
        setTaskInput("");
      }
    }
  };

  if (!editable) {
    // Read-only view: render tasks as simple left-aligned bullets/spans
    const dummyTasks = [
      "Designed and implemented feature X",
      "Improved performance by 30%",
      "Led code reviews and mentoring",
    ];

    const displayTasks = tasks && tasks.length > 0 ? tasks : dummyTasks;

    return (
      <div className="task-list">
        {displayTasks.map((task, index) => (
          <div key={index} className="task-item">
            <span className="task-bullet">•</span>
            <span className="task-content">{task}</span>
          </div>
        ))}
      </div>
    );
  }

  // Editable view
  return (
    <div className="task-list">
      {tasks.map(
        (task, index) =>
          task.length > 0 && (
            <div key={index} className="task-item">
              <span className="task-bullet">•</span>
              <div className="task-content">
                <DivInput
                  value={task}
                  onChange={(value) =>
                    handleTaskInputChange && handleTaskInputChange(index, value)
                  }
                  placeholder="Enter a Task"
                  maxLength={maxLength}
                />
              </div>
            </div>
          ),
      )}
      <div className="task-item">
        <span className="task-bullet">•</span>
        <div className="task-input">
          <DivInput
            placeholder="Enter a task"
            onChange={(value) => setTaskInput(value)}
            value={taskInput}
            onKeyPress={handleKeyPress}
            maxLength={maxLength}
          />
        </div>
      </div>
    </div>
  );
};

export default TaskManager;
