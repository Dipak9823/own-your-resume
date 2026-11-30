import React from "react";
import "./workExperience.css";

import DivInput from "../../common/inputField/divInput";
import TaskManager from "../../common/taskManager";
import { Title } from "../../common/title";
import { useAppDispatch, useAppSelector } from "../../store/root";
import {
  addWorkExperience,
  addWorkTask,
  removeWorkExperience,
  removeWorkTask,
  updateWorkField,
  updateWorkTask,
} from "../../store/workExperience/workExperienceSlice";
import DeleteButton from "../../common/deleteButton";
import AddProjectButton from "../../common/addButton";
import StartEndDateField, {
  DateRangeValue,
} from "../../common/startEndDateField";
import {
  resumeFieldLimits,
  resumeFieldSchemas,
} from "../../validation/resume";

export type WorkExperienceDataType = {
  id: string;
  organisation: string;
  position: string;
  description: string;
  startMonth: string;
  startYear: string;
  endMonth: string;
  endYear: string;
  city: string;
  country: string;
  tasks: Array<string>;
};

type Props = {
  editable?: boolean;
  startIndex?: number;
  endIndex?: number;
  showTitle?: boolean;
};

const WorkExperience: React.FC<Props> = ({
  editable = false,
  startIndex = 0,
  endIndex,
  showTitle = true,
}) => {
  const dispatch = useAppDispatch();
  const workExperience = useAppSelector((state) => state.workExperience);

  const handleOrganisationChange = (
    index: number,
    key: keyof WorkExperienceDataType,
    value: string,
  ) => {
    if (key === "tasks") return;
    dispatch(updateWorkField({ index, field: key, value }));
  };

  const handleDateRangeChange = (index: number, value: DateRangeValue) => {
    dispatch(
      updateWorkField({
        index,
        field: "startMonth",
        value: value.startMonth,
      }),
    );
    dispatch(
      updateWorkField({
        index,
        field: "startYear",
        value: value.startYear,
      }),
    );
    dispatch(
      updateWorkField({
        index,
        field: "endMonth",
        value: value.endMonth,
      }),
    );
    dispatch(
      updateWorkField({
        index,
        field: "endYear",
        value: value.endYear,
      }),
    );
  };

  const updateTasks = (
    index: number,
    taskIndex: number | null,
    value: string,
  ) => {
    if (taskIndex === null) {
      // Add new task
      const prevLen = workExperience[index]?.tasks.length ?? 0;
      dispatch(addWorkTask(index)); // pushes empty string at prevlen
      // set the newly added tasks value
      dispatch(updateWorkTask({ index, taskIndex: prevLen, value }));
    } else {
      // Update existing task
      dispatch(updateWorkTask({ index, taskIndex, value }));
    }
  };

  const handleAddWorkExperience = () => {
    dispatch(addWorkExperience());
  };

  const deleteWorkExperience = (index: number) => {
    if (workExperience.length > 1) {
      dispatch(removeWorkExperience(index));
    }
  };

  const handleRemoveTask = (index: number, taskIndex: number) => {
    dispatch(removeWorkTask({ index, taskIndex }));
  };

  return (
    <div className="work-experience">
      {!editable && showTitle && <Title titleName="Work Experience" />}
      <div className="add-button">
        {editable && (
          <AddProjectButton
            label="Add work experience"
            handleAdd={handleAddWorkExperience}
          />
        )}
      </div>
      <div className="organisation-details-wrapper">
        {workExperience
          .slice(startIndex, endIndex)
          .map((organisationData, visibleIndex) => {
            const index = startIndex + visibleIndex;

            return (
              <div className="organisation-details" key={index}>
                {editable ? (
                  <DivInput
                    placeholder=""
                    label="Organisation"
                    value={organisationData.organisation}
                    maxLength={resumeFieldLimits.workExperience.organisation}
                    validationSchema={resumeFieldSchemas.workOrganisation}
                    onChange={(value) =>
                      handleOrganisationChange(index, "organisation", value)
                    }
                    fontSize="18px"
                    // fontWeight="bold"
                  />
                ) : (
                  <span
                    className="work-placeholder organisation"
                    style={{
                      fontSize: "30px",
                      fontWeight: "bold",
                      display: "block",
                    }}
                  >
                    {organisationData.organisation || "Organisation"}
                  </span>
                )}

                {editable ? (
                  <DivInput
                    placeholder=""
                    label="Title/Position"
                    value={organisationData.position}
                    maxLength={resumeFieldLimits.workExperience.position}
                    validationSchema={resumeFieldSchemas.workPosition}
                    onChange={(value) =>
                      handleOrganisationChange(index, "position", value)
                    }
                    fontSize="16px"
                    // fontWeight="900"
                  />
                ) : (
                  <span
                    className="work-placeholder position"
                    style={{
                      fontSize: "16px",
                      fontWeight: 500,
                      display: "block",
                    }}
                  >
                    {organisationData.position || "Title/Position"}
                  </span>
                )}

                <div className="date-city">
                  <div className="date-range-wrapper">
                    <StartEndDateField
                      groupLabel="Work experience date range"
                      editable={editable}
                      allowPresent={editable}
                      value={{
                        startMonth: organisationData.startMonth,
                        startYear: organisationData.startYear,
                        endMonth: organisationData.endMonth,
                        endYear: organisationData.endYear,
                      }}
                      onChange={(dateValue) =>
                        handleDateRangeChange(index, dateValue)
                      }
                    />
                  </div>

                  {editable ? (
                    <DivInput
                      placeholder=""
                      label="City"
                      value={organisationData.city}
                      maxLength={resumeFieldLimits.workExperience.city}
                      onChange={(value) =>
                        handleOrganisationChange(index, "city", value)
                      }
                      fontSize="16px"
                    />
                  ) : (
                    <span
                      className="work-placeholder city"
                      style={{ fontSize: "13px", display: "block" }}
                    >
                      {organisationData.city || "City"}
                    </span>
                  )}
                </div>

                {editable ? (
                  <DivInput
                    placeholder=""
                    label="Organization Description (optional)"
                    value={organisationData.description}
                    maxLength={resumeFieldLimits.workExperience.description}
                    onChange={(value) =>
                      handleOrganisationChange(index, "description", value)
                    }
                  />
                ) : (
                  <span
                    className="work-placeholder description"
                    style={{ display: "block" }}
                  >
                    {organisationData.description || "Organization Description"}
                  </span>
                )}

                <div className="tasks">
                  <div className="task-achievement-title">
                    Tasks/Achievement
                  </div>
                  <TaskManager
                    tasks={organisationData.tasks}
                    handleTaskInputChange={(taskIndex, value) =>
                      updateTasks(index, taskIndex, value)
                    }
                    editable={editable}
                  />
                </div>

                {editable && (
                  <div className="delete-button">
                    <DeleteButton
                      handleDelete={() => deleteWorkExperience(index)}
                    />
                  </div>
                )}
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default WorkExperience;
