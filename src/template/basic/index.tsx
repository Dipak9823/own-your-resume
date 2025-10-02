import React, { useState, useEffect, useRef, Component } from "react";

import "./basic.css";
import WorkExperience from "../../component/workExperience";
import Education from "../../component/education";
import Skills from "../../component/skills";
import Projects from "../../component/projects";
import Achievement from "../../component/achievements";
import Languages from "../../component/language";
import ContactDetails from "../../component/contactDetails";
import HeaderDetails from "../../component/header/headerDetails";

import { ResumeTemplate } from "./ResumeTemplate";


export const BasicTemplate: React.FC = () => {
  return (
    <ResumeTemplate>
      <HeaderDetails />
      <ContactDetails />
      <WorkExperience />
      <Education />
      <Skills />
      <Projects />
      <Achievement />
      <Languages />
    </ResumeTemplate>
  );
};

export default BasicTemplate;
