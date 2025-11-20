import React, { useState } from "react";
import "./workExperience.css";

import DivInput from "../../common/inputField/divInput";
import AddDeleteButton from "../../common/addDeleteButton";
import TaskManager from "../../common/taskManager";
import { Title } from "../../common/title";

export type WorkExperienceDataType = {
  organisation: string;
  position: string;
  description: string;
  startEndDate: string;
  city: string;
  country: string;
  tasks: Array<string>;
};

const WorkExperience: React.FC = () => {
  const [workExperience, setWorkExperience] = useState<WorkExperienceDataType[]>([
    {
      organisation: "",
      position: "",
      description: "",
      startEndDate: "",
      city: "",
      country: "",
      tasks: [],
    },
  ]);

  const handleOrganisationChange = (
    index: number,
    key: keyof WorkExperienceDataType,
    value: string
  ) => {
    const updatedWorkExperience = [...workExperience];
    if (key !== "tasks") {
      updatedWorkExperience[index][key] = value;
    }
    setWorkExperience(updatedWorkExperience);
  };

  const updateTasks = (
    index: number,
    taskIndex: number | null,
    value: string
  ) => {
    const updatedWorkExperience = [...workExperience];

    if (taskIndex === null) {
      // Add new task
      updatedWorkExperience[index].tasks = [
        ...updatedWorkExperience[index].tasks,
        value,
      ];
    } else {
      // Update existing task
      updatedWorkExperience[index].tasks[taskIndex] = value;
    }

    setWorkExperience(updatedWorkExperience);
  };

  const addWorkExperience = () => {
    const newExperience = {
      organisation: "",
      position: "",
      description: "",
      startEndDate: "",
      city: "",
      country: "",
      tasks: [],
    };
    const updatedExperience = [...workExperience, newExperience];
    setWorkExperience(updatedExperience);
  };

  const deleteWorkExperience = (index: number) => {
    if (workExperience.length > 1) {
      const updateExperience = workExperience.filter((_, i) => i !== index);
      setWorkExperience(updateExperience);
    }
  };

  return (
    <div className="work-experience">
      <Title titleName="Work Experience" />
      {workExperience.map((organisationData, index) => (
        <div className="organisation-details">
          <div className="add-delete-button">
            <AddDeleteButton
              handleAdd={addWorkExperience}
              handleDelete={() => deleteWorkExperience(index)}
            />
          </div>
          <DivInput
            placeholder="Organisation"
            value={organisationData.organisation}
            onChange={(value) =>
              handleOrganisationChange(index, "organisation", value)
            }
            fontSize="22px"
            fontWeight="bold"
          />
          <DivInput
            placeholder="Title/Position"
            value={organisationData.position}
            onChange={(value) =>
              handleOrganisationChange(index, "position", value)
            }
            fontSize="16px"
            fontWeight="900"
          />
          <div className="start-end-date"></div>

          <DivInput
            placeholder="City"
            value={organisationData.city}
            onChange={(value) => handleOrganisationChange(index, "city", value)}
            fontSize="13px"
          />

          <DivInput
            placeholder="Organization Description (optional)"
            value={organisationData.description}
            onChange={(value) =>
              handleOrganisationChange(index, "description", value)
            }
          />

          <div className="tasks">
            <div className="task-achievement-title">Tasks/Achievement</div>
            <TaskManager
              tasks={organisationData.tasks}
              handleTaskInputChange={(taskIndex, value) =>
                updateTasks(index, taskIndex, value)
              }
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default WorkExperience;
