import React, { useState } from "react";

import DivInput from "../../common/inputField/divInput";
import "./education.css";
import AddDeleteButton from "../../common/addDeleteButton";
import { Title } from "../../common/title";

export type EducationDataType = {
  studyProgram: string;
  institute: string;
  startEndDate: string;
  city: string;
  course: string;
  grade: string;
};

const Education: React.FC = () => {
  const [educationData, setEducation] = useState<EducationDataType[]>([
    {
      studyProgram: "",
      institute: "",
      startEndDate: "",
      city: "",
      course: "",
      grade: "",
    },
  ]);

  const handleEducationChange = (
    index: number,
    field: keyof EducationDataType,
    value: string
  ) => {
    const updatedEducationalChange = [...educationData];
    updatedEducationalChange[index][field] = value;
    setEducation(updatedEducationalChange);
  };

  const addEducation = () => {
    const newEducation = {
      studyProgram: "",
      institute: "",
      startEndDate: "",
      city: "",
      course: "",
      grade: "",
    };
    const updatedEducation = [...educationData, newEducation];
    setEducation(updatedEducation);
  };

  const deleteEducation = (index: number) => {
    if (educationData.length > 1) {
      const updatedEducation = educationData.filter((_, i) => i !== index);
      setEducation(updatedEducation);
    }
  };

  return (
    <div className="education">
      <Title titleName="Education" />
      {educationData.map((data, index) => (
        <div className="education-detail">
          <DivInput
            placeholder="Institute/University"
            value={data.institute}
            onChange={(value) =>
              handleEducationChange(index, "institute", value)
            }
            fontSize="22px"
            fontWeight="bold"
          />
          <DivInput
            placeholder="Study Program"
            value={data.studyProgram}
            onChange={(value) =>
              handleEducationChange(index, "studyProgram", value)
            }
            fontSize="16px"
            fontWeight="900"
          />

          <div className="date-city">
            <div className="date">time</div>
            <div className="city">
              <DivInput
                placeholder="City"
                value={data.city}
                onChange={(value) =>
                  handleEducationChange(index, "city", value)
                }
                fontSize="13px"
              />
            </div>
          </div>

          <div className="course-gpa">
            <div className="course-input">
              <div className="course-text">Course</div>
              <DivInput
                placeholder="course"
                value={data.course}
                onChange={(value) =>
                  handleEducationChange(index, "course", value)
                }
              />
            </div>
            <div className="grade-input">
              <div className="grade-text">Grade</div>
              <DivInput
                placeholder="GPA"
                value={data.grade}
                onChange={(value) =>
                  handleEducationChange(index, "grade", value)
                }
              />
            </div>
          </div>
          <AddDeleteButton
            handleAdd={addEducation}
            handleDelete={() => deleteEducation(index)}
          />
        </div>
      ))}
    </div>
  );
};

export default Education;
