import React from "react";
import DivInput from "../../../common/inputField/divInput";
import "./headerDetails.css";
import { useAppDispatch, useAppSelector } from "../../../store/root";
import { setHeaderField } from "../../../store/header/headerSlice";
import {
  resumeFieldLimits,
  resumeFieldSchemas,
} from "../../../validation/resume";

export type HeaderType = {
  name: string;
  professionalTitle: string;
  pitch: string;
};

const HeaderDetails = ({ editable = true }: { editable?: boolean }) => {
  const dispatch = useAppDispatch();
  const headerData = useAppSelector((state) => state.header);

  const handleHeaderChange = (field: keyof HeaderType, value: string) => {
    dispatch(setHeaderField({ field, value }));
  };

  return (
    <div className="header">
      <div className="name">
        {editable ? (
          <DivInput
            onChange={(value) => handleHeaderChange("name", value)}
            placeholder=""
            label="Name"
            value={headerData.name}
            maxLength={resumeFieldLimits.header.name}
            validationSchema={resumeFieldSchemas.name}
            fontSize="16px"
          />
        ) : (
          <h1 className="resume-name">{headerData.name}</h1>
        )}
      </div>
      <div className="professional-title">
        {editable ? (
          <DivInput
            onChange={(value) => handleHeaderChange("professionalTitle", value)}
            value={headerData.professionalTitle}
            placeholder=""
            label="Professional Title"
            maxLength={resumeFieldLimits.header.professionalTitle}
            fontWeight="lighter"
          />
        ) : (
          <p className="resume-professional-title">
            {headerData.professionalTitle}
          </p>
        )}
      </div>
      <div className="pitch">
        {editable ? (
          <DivInput
            onChange={(value) => handleHeaderChange("pitch", value)}
            value={headerData.pitch}
            placeholder=""
            label="Pitch"
            maxLength={resumeFieldLimits.header.pitch}
          />
        ) : (
          <p className="resume-pitch">{headerData.pitch}</p>
        )}
      </div>
    </div>
  );
};

export default HeaderDetails;
