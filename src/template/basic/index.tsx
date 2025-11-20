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
  // 👇 create the ref here
  const liveRef = useRef<HTMLDivElement | null>(null);

  return (
    <div style={{ display: "flex", gap: 20 }}>
     

      {/* Right side: Preview (pages) */}
      <ResumeTemplate sourceRef={liveRef}>
        {/* 🔥 Pass the SAME children, but WITHOUT ref here */}
        <div>
          <HeaderDetails />
          <ContactDetails />
          <WorkExperience />
          <Education />
          <Skills />
          <Projects />
          <Achievement />
          <Languages />
        </div>
      </ResumeTemplate>
    </div>
  );
};

export default BasicTemplate;
