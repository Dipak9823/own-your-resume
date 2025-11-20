// import MultiPageContainer from "../../component/multiPageContainer";
import BasicTemplate from "../../template/basic";
import "./editor.css";
import "./"

// ResumeEditorPage.tsx
import React, { useState } from "react";
import WorkExperience from "../../component/workExperience";
import Education from "../../component/education";
import Skills from "../../component/skills";
import Projects from "../../component/projects";
import Achievement from "../../component/achievements";
import Languages from "../../component/language";
import ContactDetails from "../../component/contactDetails";
import HeaderDetails from "../../component/header/headerDetails";
import SectionsSidebar from "../../component/sectionSidebar/SectionsSidedbar";
import SectionEditor from "../../component/sectionSidebar/SectionEditor";

function ResumeEditorPage() {
  const [active, setActive] = useState<string>("Personal Info");

  const sections = [
    "Personal Info",
    "Contact",
    "Work Experience",
    "Education",
    "Skills",
    "Projects",
    "Achievements",
    "Languages",
  ];

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {/* Sidebar */}
      <SectionsSidebar sections={sections} active={active} onSelect={setActive} />

      {/* Main editor area */}
      <div style={{ flex: 1, padding: 20, overflowY: "auto" }}>
        <SectionEditor title="Personal Info" open={active === "Personal Info"}>
          <HeaderDetails />
        </SectionEditor>

        <SectionEditor title="Contact" open={active === "Contact"}>
          <ContactDetails />
        </SectionEditor>

        <SectionEditor title="Work Experience" open={active === "Work Experience"}>
          <WorkExperience />
        </SectionEditor>

        <SectionEditor title="Education" open={active === "Education"}>
          <Education />
        </SectionEditor>

        <SectionEditor title="Skills" open={active === "Skills"}>
          <Skills />
        </SectionEditor>

        <SectionEditor title="Projects" open={active === "Projects"}>
          <Projects />
        </SectionEditor>

        <SectionEditor title="Achievements" open={active === "Achievements"}>
          <Achievement />
        </SectionEditor>

        <SectionEditor title="Languages" open={active === "Languages"}>
          <Languages />
        </SectionEditor>
      </div>
    </div>
  );
}


export default ResumeEditorPage;
