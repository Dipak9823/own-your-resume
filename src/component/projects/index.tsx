import React, { useState } from "react";
import DivInput from "../../common/inputField/divInput";
import TaskManager from "../../common/taskManager";
import AddDeleteButton from "../../common/addDeleteButton";
import "./projects.css";
import { Title } from "../../common/title";

export type ProjectDataType = {
  name: string;
  startEndDate: string;
  description: Array<string>;
};

const Projects = () => {
  const [projects, setProjects] = useState<ProjectDataType[]>([
    {
      name: "",
      startEndDate: "",
      description: [],
    },
  ]);

  const addProject = () => {
    const newProject = {
      name: "",
      startEndDate: "",
      description: [],
    };
    const updatedProject = [...projects, newProject];
    setProjects(updatedProject);
  };

  const handleOnProjectChange = (
    index: number,
    key: keyof ProjectDataType,
    value: string
  ) => {
    const updateProject = [...projects];
    if (key !== "description") {
      updateProject[index][key] = value;
    }
    setProjects(updateProject);
  };

  const handleDescriptionChange = (
    index: number,
    descriptionIndex: number | null,
    value: string
  ) => {
    const updateProject = [...projects];

    if (descriptionIndex === null) {
      updateProject[index].description = [
        ...updateProject[index].description,
        value,
      ];
    } else {
      updateProject[index].description[descriptionIndex] = value;
    }

    setProjects(updateProject);
  };

  const deleteProject = (index: number) => {
    if (projects.length > 1) {
      const updatedEducation = projects.filter((_, i) => i !== index);
      setProjects(updatedEducation);
    }
  };

  return (
    <div className="projects">
      <Title titleName={"Projects"} />
      <div className="projects-details">
        {projects.map((project, index) => (
          <div className="project-item">
            <DivInput
              placeholder="Project Name"
              value={project.name}
              onChange={() =>
                handleOnProjectChange(index, "name", project.name)
              }
              // fontSize="22px"
              // fontWeight="bold"
            />

            <div className="start-end-date"></div>

            <div className="project-description">
              <div className="description-title">Description</div>
              <TaskManager
                tasks={project.description}
                handleTaskInputChange={(taskIndex, value) =>
                  handleDescriptionChange(index, taskIndex, value)
                }
              />
            </div>
            <div className="addDelete-button">
              <AddDeleteButton
                handleAdd={addProject}
                handleDelete={() => deleteProject(index)}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
