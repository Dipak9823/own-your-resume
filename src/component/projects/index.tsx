import React from "react";
import DivInput from "../../common/inputField/divInput";
import TaskManager from "../../common/taskManager";
import "./projects.css";
import { Title } from "../../common/title";
import AddProjectButton from "../../common/addButton";
import DeleteProjectButton from "../../common/deleteButton";
import { useAppDispatch, useAppSelector } from "../../store/root";
import {
  addProject,
  removeProject,
  updateProjectField,
} from "../../store/project/projectSlice";

export type ProjectDataType = {
  id: string;
  name: string;
  startEndDate: string;
  description: Array<string>;
};

type Props = {
  editable?: boolean;
  startIndex?: number;
  endIndex?: number;
  showTitle?: boolean;
};

const hasPresentEndDate = (dateRange: string) =>
  /(?:^|-\s*)present$/i.test(dateRange.trim());

const getProjectStartYear = (dateRange: string) => {
  const rangeWithoutPresent = dateRange.trim().replace(/\s*-\s*present$/i, "");
  if (!rangeWithoutPresent || /^present$/i.test(rangeWithoutPresent)) return "";
  return rangeWithoutPresent.split(/\s*-\s*/)[0]?.trim() ?? "";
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
    if (key !== "description") {
      dispatch(updateProjectField({ index, field: key, value }));
    }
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

              {editable ? (
                <div className="project-date-editor">
                  <DivInput
                    placeholder="2023 - Present"
                    label="Project years"
                    value={project.startEndDate}
                    onChange={(value) =>
                      handleOnProjectChange(index, "startEndDate", value)
                    }
                    fontSize="11px"
                    color="#68726f"
                  />
                  <label className="project-present-option">
                    <input
                      type="checkbox"
                      checked={hasPresentEndDate(project.startEndDate)}
                      onChange={(event) => {
                        const startYear = getProjectStartYear(
                          project.startEndDate,
                        );
                        const nextDate = event.target.checked
                          ? [startYear, "Present"].filter(Boolean).join(" - ")
                          : startYear;
                        handleOnProjectChange(index, "startEndDate", nextDate);
                      }}
                    />
                    Present
                  </label>
                </div>
              ) : (
                <div className="start-end-date">
                  {project.startEndDate || ""}
                </div>
              )}
              <div className="project-description">
                <div className="description-title">Description</div>
                <TaskManager
                  tasks={project.description}
                  handleTaskInputChange={(taskIndex, value) =>
                    handleDescriptionChange(index, taskIndex, value)
                  }
                  editable={editable}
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
