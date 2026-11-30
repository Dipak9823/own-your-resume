import React from "react";

import DivInput from "../../common/inputField/divInput";
import "./education.css";
import { Title } from "../../common/title";
import AddProjectButton from "../../common/addButton";
import DeleteButton from "../../common/deleteButton";
import StartEndDateField, {
  DateRangeValue,
} from "../../common/startEndDateField";
import { useAppDispatch, useAppSelector } from "../../store/root";
import {
  addEducation,
  removeEducation,
  updateEducationField,
} from "../../store/education/educationSlice";
import {
  resumeFieldLimits,
  resumeFieldSchemas,
} from "../../validation/resume";

export type EducationDataType = {
  id: string;
  studyProgram: string;
  institute: string;
  startMonth: string;
  startYear: string;
  endMonth: string;
  endYear: string;
  city: string;
  course: string;
  grade: string;
};

type Props = {
  editable?: boolean;
  startIndex?: number;
  endIndex?: number;
  showTitle?: boolean;
};

const Education: React.FC<Props> = ({
  editable = false,
  startIndex = 0,
  endIndex,
  showTitle = true,
}) => {
  const dispatch = useAppDispatch();
  const educationData = useAppSelector((state) => state.education);

  const handleEducationChange = (
    index: number,
    field: keyof EducationDataType,
    value: string,
  ) => {
    dispatch(updateEducationField({ index, field, value }));
  };

  const addEducationEntry = () => {
    dispatch(addEducation());
  };

  const deleteEducation = (index: number) => {
    if (educationData.length > 1) {
      dispatch(removeEducation(index));
    }
  };

  const handleDateRangeChange = (index: number, value: DateRangeValue) => {
    dispatch(
      updateEducationField({
        index,
        field: "startMonth",
        value: value.startMonth,
      }),
    );
    dispatch(
      updateEducationField({
        index,
        field: "startYear",
        value: value.startYear,
      }),
    );
    dispatch(
      updateEducationField({ index, field: "endMonth", value: value.endMonth }),
    );
    dispatch(
      updateEducationField({ index, field: "endYear", value: value.endYear }),
    );
  };

  return (
    <div className="education">
      {showTitle && <Title titleName="Education" />}
      {editable && (
        <div className="add-button">
          <AddProjectButton
            label="Add Education"
            handleAdd={addEducationEntry}
          />
        </div>
      )}

      <div className="education-list">
        {educationData.slice(startIndex, endIndex).map((data, visibleIndex) => {
          const index = startIndex + visibleIndex;

          return (
            <div className="education-detail" key={index}>
              {editable && (
                <div className="delete-button">
                  <DeleteButton handleDelete={() => deleteEducation(index)} />
                </div>
              )}

              <div className="education-left-details">
                {editable ? (
                  <DivInput
                    placeholder=""
                    label="Institute/University"
                    value={data.institute}
                    maxLength={resumeFieldLimits.education.institute}
                    validationSchema={resumeFieldSchemas.educationInstitute}
                    onChange={(value) =>
                      handleEducationChange(index, "institute", value)
                    }
                    fontSize="22px"
                    fontWeight="bold"
                  />
                ) : (
                  <span
                    className="edu-placeholder institute"
                    style={{
                      fontSize: "22px",
                      fontWeight: "bold",
                      display: "block",
                    }}
                  >
                    {data.institute || "Institute/University"}
                  </span>
                )}

                <div className="date-city">
                  <div className="date-range-wrapper">
                    <StartEndDateField
                      groupLabel="Education date range"
                      editable={editable}
                      value={{
                        startMonth: data.startMonth,
                        startYear: data.startYear,
                        endMonth: data.endMonth,
                        endYear: data.endYear,
                      }}
                      onChange={(dateValue) =>
                        handleDateRangeChange(index, dateValue)
                      }
                    />
                  </div>
                  <div className="city">
                    {editable ? (
                      <DivInput
                        placeholder=""
                        label="City"
                        value={data.city}
                        maxLength={resumeFieldLimits.education.city}
                        onChange={(value) =>
                          handleEducationChange(index, "city", value)
                        }
                        fontSize="13px"
                      />
                    ) : (
                      <span
                        className="edu-placeholder city"
                        style={{ fontSize: "13px", display: "block" }}
                      >
                        {data.city || "City"}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {editable ? (
                <DivInput
                  placeholder=""
                  label="Study Program"
                  value={data.studyProgram}
                  maxLength={resumeFieldLimits.education.studyProgram}
                  validationSchema={resumeFieldSchemas.educationProgram}
                  onChange={(value) =>
                    handleEducationChange(index, "studyProgram", value)
                  }
                  fontSize="16px"
                  fontWeight="900"
                />
              ) : (
                <span
                  className="edu-placeholder program"
                  style={{
                    fontSize: "16px",
                    fontWeight: 900,
                    display: "block",
                  }}
                >
                  {data.studyProgram || "Study Program"}
                </span>
              )}

              <div className="course-gpa">
                <div className="course-input">
                  <div className="course-text">Course</div>
                  {editable ? (
                    <DivInput
                      placeholder=""
                      label="course"
                      value={data.course}
                      maxLength={resumeFieldLimits.education.course}
                      onChange={(value) =>
                        handleEducationChange(index, "course", value)
                      }
                    />
                  ) : (
                    <span
                      className="edu-placeholder course"
                      style={{ display: "block" }}
                    >
                      {data.course || "Course details"}
                    </span>
                  )}
                </div>
                <div className="grade-input">
                  <div className="grade-text">Grade</div>
                  {editable ? (
                    <DivInput
                      placeholder=""
                      label="GPA"
                      value={data.grade}
                      maxLength={resumeFieldLimits.education.grade}
                      onChange={(value) =>
                        handleEducationChange(index, "grade", value)
                      }
                    />
                  ) : (
                    <span
                      className="edu-placeholder grade"
                      style={{ display: "block" }}
                    >
                      {data.grade || "GPA"}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Education;
