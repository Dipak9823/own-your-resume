import React from "react";
import { BasicTemplate } from "../basic";
import "./modern.css";

type Props = {
  selectedTemplate?: string;
};

const ModernTemplate: React.FC<Props> = () => {
  return (
    <div className="resume-template resume-template-modern">
      <BasicTemplate selectedTemplate="modern" />
    </div>
  );
};

export default ModernTemplate;
