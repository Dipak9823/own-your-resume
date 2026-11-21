import React from "react";
import { BasicTemplate } from "../basic";
import "./profileFocus.css";

type Props = {
  selectedTemplate?: string;
};

const ProfileFocusTemplate: React.FC<Props> = () => {
  return (
    <div className="resume-template resume-template-profile-focus">
      <BasicTemplate selectedTemplate="sidebar" />
    </div>
  );
};

export default ProfileFocusTemplate;
