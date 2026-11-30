import React from "react";
import DivInput from "../../common/inputField/divInput";
import TaskManager from "../../common/taskManager";
import "./projects.css";
import { Title } from "../../common/title";
import AddProjectButton from "../../common/addButton";
import DeleteProjectButton from "../../common/deleteButton";
import StartEndDateField, {
  DateRangeValue,
} from "../../common/startEndDateField";
import { useAppDispatch, useAppSelector } from "../../store/root";
import {
  addProject,
  removeProject,
  updateProjectField,
} from "../../store/project/projectSlice";
import { resumeFieldLimits } from "../../validation/resume";

export type ProjectDataType = {
  id: string;
  name: string;
  startMonth: string;
  startYear: string;
  endMonth: string;
  endYear: string;
  description: Array<string>;
};

type Props = {
  editable?: boolean;
  startIndex?: number;
  endIndex?: number;
  showTitle?: boolean;
};

const Projects: React.FC<Props> = ({
  editable = false,
  startIndex = 0,
  endIndex,
  showTitle = true,
}) => {
  const dispatch = useAppDispatch();
  const projects = useAppSelector((state) => state.projects);

  const addProjectEntry = () => {
    dispatch(addProject());
  };

  const handleOnProjectChange = (
    index: number,
    key: keyof ProjectDataType,
    value: string,
  ) => {
    if (key === "description") return;
    dispatch(updateProjectField({ index, field: key, value }));
  };

  const handleDateRangeChange = (index: number, value: DateRangeValue) => {
    (Object.keys(value) as Array<keyof DateRangeValue>).forEach((field) => {
      handleOnProjectChange(index, field, value[field]);
    });
  };

  const handleDescriptionChange = (
    index: number,
    descriptionIndex: number | null,
    value: string,
  ) => {
    if (descriptionIndex === null) {
      dispatch(
        updateProjectField({
          index,
          field: "description",
          value: [...projects[index].description, value],
        }),
      );
    } else {
      const description = [...projects[index].description];
      description[descriptionIndex] = value;
      dispatch(
        updateProjectField({ index, field: "description", value: description }),
      );
    }
  };

  const deleteProject = (index: number) => {
    if (projects.length > 1) {
      dispatch(removeProject(index));
    }
  };

  return (
    <div className="projects">
      {!editable && showTitle && <Title titleName={"Projects:"} />}
      <div className="add-button">
        {editable && (
          <AddProjectButton label="Add Project" handleAdd={addProjectEntry} />
        )}
      </div>
      <div className="projects-details">
        {projects.slice(startIndex, endIndex).map((project, visibleIndex) => {
          const index = startIndex + visibleIndex;

          return (
            <div className="project-item" key={index}>
              {editable && (
                <div className="delete-button">
                  <DeleteProjectButton
                    handleDelete={() => deleteProject(index)}
                  />
                </div>
              )}
              {editable ? (
                <DivInput
                  placeholder=""
                  label="Project Name"
                  value={project.name}
                  maxLength={resumeFieldLimits.projects.name}
                  onChange={(value) =>
                    handleOnProjectChange(index, "name", value)
                  }
                  // fontSize="22px"
                  // fontWeight="bold"
                />
              ) : (
                <span
                  className="project-placeholder name"
                  style={{
                    fontSize: "22px",
                    fontWeight: "bold",
                    display: "block",
                  }}
                >
                  {project.name || "Project Name"}
                </span>
              )}

              <div className="date-range-wrapper project-date-editor">
                <StartEndDateField
                  groupLabel="Project date range"
                  editable={editable}
                  allowPresent={editable}
                  value={{
                    startMonth: project.startMonth,
                    startYear: project.startYear,
                    endMonth: project.endMonth,
                    endYear: project.endYear,
                  }}
                  onChange={(dateValue) =>
                    handleDateRangeChange(index, dateValue)
                  }
                />
              </div>
              <div className="project-description">
                <div className="description-title">Description</div>
                <TaskManager
                  tasks={project.description}
                  handleTaskInputChange={(taskIndex, value) =>
                    handleDescriptionChange(index, taskIndex, value)
                  }
                  editable={editable}
                  maxLength={resumeFieldLimits.projects.description}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Projects;
