import React from "react";
import { BasicTemplate } from "../basic";
import "./ats.css";

type Props = {
  selectedTemplate?: string;
};

const AtsTemplate: React.FC<Props> = () => {
  return (
    <div className="resume-template resume-template-ats">
      <BasicTemplate selectedTemplate="ats" />
    </div>
  );
};

export default AtsTemplate;
