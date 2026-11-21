// import MultiPageContainer from "../../component/multiPageContainer";
import "./editor.css";

// ResumeEditorPage.tsx
import React, { useState } from "react";
import BrandMark from "../../common/brandMark";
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

type EditorProps = {
  selectedTemplate: string;
  onBack: () => void;
  onPreview: () => void;
};

function ResumeEditorPage({
  selectedTemplate,
  onBack,
  onPreview,
}: EditorProps) {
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

  const activeIndex = sections.indexOf(active);

  return (
    <div className="editor-page">
      <div className="editor-toolbar">
        <div className="editor-toolbar-leading">
          <a
            className="brand-mark-link"
            href="/dashboard"
            aria-label="Resume studio home"
          >
            <BrandMark />
          </a>
          <button
            className="back-button"
            type="button"
            aria-label="Back to templates"
            onClick={onBack}
          >
            <span aria-hidden="true">←</span> Templates
          </button>
        </div>
        <div className="editor-context">
          <span className="editor-kicker">Resume builder</span>
          <strong>{selectedTemplate} template</strong>
        </div>
        <div className="toolbar-actions">
          <span className="saved-status">
            <span /> Saved locally
          </span>
          <button className="preview-button" type="button" onClick={onPreview}>
            Preview
          </button>
        </div>
      </div>
      <div className="editor-body">
        <aside className="editor-sidebar">
          <div className="sidebar-intro">
            <span className="editor-kicker">
              Step {activeIndex + 1} of {sections.length}
            </span>
            <h1>Build your resume</h1>
            <p>Complete each section. Your changes are saved as you work.</p>
          </div>
          <SectionsSidebar
            sections={sections}
            active={active}
            onSelect={setActive}
          />
        </aside>

        <main className="editor-main">
          <div className="form-heading">
            <span className="section-number">
              {String(activeIndex + 1).padStart(2, "0")}
            </span>
            <div>
              <span className="editor-kicker">Current section</span>
              <h2>{active}</h2>
            </div>
          </div>
          <SectionEditor title="" open={active === "Personal Info"}>
            <HeaderDetails editable={true} />
          </SectionEditor>

          <SectionEditor title="Contact" open={active === "Contact"}>
            <ContactDetails editable={true} />
          </SectionEditor>

          <SectionEditor title="" open={active === "Work Experience"}>
            <WorkExperience editable={true} />
          </SectionEditor>

          <SectionEditor title="Education" open={active === "Education"}>
            <Education editable={true} />
          </SectionEditor>

          <SectionEditor title="Skills" open={active === "Skills"}>
            <Skills editable={true} />
          </SectionEditor>

          <SectionEditor title="Projects" open={active === "Projects"}>
            <Projects editable={true} />
          </SectionEditor>

          <SectionEditor title="Achievements" open={active === "Achievements"}>
            <Achievement editable={true} />
          </SectionEditor>

          <SectionEditor title="Languages" open={active === "Languages"}>
            <Languages editable={true} />
          </SectionEditor>
          <div className="form-navigation">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => setActive(sections[activeIndex - 1])}
            >
              ← Previous
            </button>
            <button
              className="next-section"
              type="button"
              disabled={activeIndex === sections.length - 1}
              onClick={() => setActive(sections[activeIndex + 1])}
            >
              Next section <span>→</span>
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}

export default ResumeEditorPage;
