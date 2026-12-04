import "./editor.css";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { batch, shallowEqual } from "react-redux";
import BrandMark from "../../common/brandMark";
import AccountMenu from "../../component/accountMenu";
import WorkExperience from "../../component/workExperience";
import Education from "../../component/education";
import Skills from "../../component/skills";
import Projects from "../../component/projects";
import Achievement from "../../component/achievements";
import Languages from "../../component/language";
import Certifications from "../../component/certifications";
import ContactDetails from "../../component/contactDetails";
import HeaderDetails from "../../component/header/headerDetails";
import SectionsSidebar from "../../component/sectionSidebar/SectionsSidedbar";
import SectionEditor from "../../component/sectionSidebar/SectionEditor";
import { api, ApiError, ResumeContent, User } from "../../api/client";
import { useAppDispatch, useAppSelector } from "../../store/root";
import { setHeader } from "../../store/header/headerSlice";
import { setContact } from "../../store/contactDetails/contactDetailsSlice";
import { setWorkExperience } from "../../store/workExperience/workExperienceSlice";
import { setEducation } from "../../store/education/educationSlice";
import { setProjects } from "../../store/project/projectSlice";
import { setAchievements } from "../../store/achievements/achievementsSlice";
import { setLanguages } from "../../store/language/languageSlice";
import { setSkills } from "../../store/skills/skillsSlice";
import { setCertifications } from "../../store/certifications/certificationsSlice";
import { createEntryId } from "../../store/createEntryId";
import { normalizeProjectDateRange } from "../../component/projects/projectDateRange";
import { createDemoResumeContent } from "../../dev/demoResumeContent";

type EditorProps = {
  resumeId: string;
  selectedTemplate: string;
  onTemplateLoaded: (templateId: string) => void;
  onSaveError: (message: string | null) => void;
  onBack: () => void;
  onPreview: () => void;
  user: User | null;
  onNavigate: (route: "/profile" | "/resumes") => void;
  onLogout: () => void;
};

const sections = [
  "Personal Info",
  "Contact",
  "Work Experience",
  "Education",
  "Skills",
  "Projects",
  "Certifications",
  "Achievements",
  "Languages",
];

const emptyContent = (): ResumeContent => ({
  header: { name: "", professionalTitle: "", pitch: "" },
  contactDetails: { email: "", linkedin: "", mobileNo: "" },
  workExperience: [],
  education: [],
  skills: [],
  projects: [],
  achievements: [],
  languages: [],
  certifications: [],
});

const hasResumeData = (content: ResumeContent) => {
  const hasText = (values: Array<string | string[] | undefined>) =>
    values.some((value) =>
      Array.isArray(value)
        ? value.some((entry) => entry.trim().length > 0)
        : Boolean(value?.trim()),
    );

  return (
    hasText([
      content.header?.name,
      content.header?.professionalTitle,
      content.header?.pitch,
      content.contactDetails?.email,
      content.contactDetails?.linkedin,
      content.contactDetails?.mobileNo,
      content.skills ?? [],
      content.languages ?? [],
      ...(content.workExperience ?? []).flatMap((entry) => [
        entry.organisation,
        entry.position,
        entry.description,
        entry.startMonth,
        entry.startYear,
        entry.endMonth,
        entry.endYear,
        entry.city,
        entry.country,
        entry.tasks,
      ]),
      ...(content.education ?? []).flatMap((entry) => [
        entry.studyProgram,
        entry.institute,
        entry.startMonth,
        entry.startYear,
        entry.endMonth,
        entry.endYear,
        entry.city,
        entry.course,
        entry.grade,
      ]),
      ...(content.projects ?? []).flatMap((entry) => [
        entry.name,
        "startMonth" in entry ? entry.startMonth : entry.startEndDate,
        "startMonth" in entry ? entry.startYear : "",
        "startMonth" in entry ? entry.endMonth : "",
        "startMonth" in entry ? entry.endYear : "",
        entry.description,
      ]),
      ...(content.achievements ?? []).flatMap((entry) => [
        entry.title,
        entry.organisationName,
      ]),
      ...(content.certifications ?? []).flatMap((entry) => [
        entry.name,
        entry.issuer,
        entry.issueDate,
        entry.expiryDate,
        entry.credentialUrl,
      ]),
    ])
  );
};

function ResumeEditorPage({
  resumeId,
  selectedTemplate,
  onTemplateLoaded,
  onSaveError,
  onBack,
  onPreview,
  user,
  onNavigate,
  onLogout,
}: EditorProps) {
  const dispatch = useAppDispatch();
  const resumeState = useAppSelector(
    (state) => ({
      header: state.header,
      contactDetails: state.contactDetails,
      workExperience: state.workExperience,
      education: state.education,
      skills: state.skills,
      projects: state.projects,
      achievements: state.achievements,
      languages: state.languages,
      certifications: state.certifications,
    }),
    shallowEqual,
  );
  const [active, setActive] = useState<string>("Personal Info");
  const [isLoaded, setIsLoaded] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saveStatus, setSaveStatus] = useState("Loading resume...");
  const baseContentRef = useRef<ResumeContent>(emptyContent());
  const versionRef = useRef(1);
  const pendingContentRef = useRef<ResumeContent | null>(null);
  const savingRef = useRef(false);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeIndex = sections.indexOf(active);

  useEffect(() => {
    let activeRequest = true;
    setIsLoaded(false);
    setLoadError(null);
    setSaveStatus("Loading resume...");
    void api
      .getResume(resumeId)
      .then((resume) => {
        if (!activeRequest) return;
        const content = { ...emptyContent(), ...resume.content };
        content.workExperience = (content.workExperience ?? []).map((entry) => ({
          ...entry,
          id: entry.id || createEntryId(),
        }));
        content.education = (content.education ?? []).map((entry) => ({
          ...entry,
          id: entry.id || createEntryId(),
        }));
        const projects = (content.projects ?? []).map((entry) => {
          const dateRange = normalizeProjectDateRange(entry);
          return {
            id: entry.id || createEntryId(),
            name: entry.name,
            ...dateRange,
            description: entry.description,
          };
        });
        content.achievements = (content.achievements ?? []).map((entry) => ({
          ...entry,
          id: entry.id || createEntryId(),
        }));
        content.certifications = (content.certifications ?? []).map((entry) => ({
          ...entry,
          id: entry.id || createEntryId(),
          issuer: entry.issuer ?? "",
          issueDate: entry.issueDate ?? "",
          expiryDate: entry.expiryDate ?? "",
          credentialUrl: entry.credentialUrl ?? "",
        }));
        const normalizedContent = { ...content, projects };
        const initialContent =
          import.meta.env.DEV && !hasResumeData(normalizedContent)
            ? createDemoResumeContent()
            : normalizedContent;
        const initialProjects = (initialContent.projects ?? []).map((entry) => {
          const dateRange = normalizeProjectDateRange(entry);
          return {
            id: entry.id || createEntryId(),
            name: entry.name,
            ...dateRange,
            description: entry.description,
          };
        });
        baseContentRef.current = normalizedContent;
        versionRef.current = resume.version;

        batch(() => {
          dispatch(setHeader(initialContent.header));
          dispatch(setContact(initialContent.contactDetails));
          dispatch(setWorkExperience(initialContent.workExperience));
          dispatch(setEducation(initialContent.education));
          dispatch(setSkills(initialContent.skills));
          dispatch(setProjects(initialProjects));
          dispatch(setAchievements(initialContent.achievements));
          dispatch(setLanguages(initialContent.languages));
          dispatch(setCertifications(initialContent.certifications));
        });
        if (resume.template?.slug) onTemplateLoaded(resume.template.slug);
        setIsLoaded(true);
        setSaveStatus("Saved to database");
      })
      .catch((error: unknown) => {
        if (!activeRequest) return;
        setLoadError(error instanceof Error ? error.message : "Unable to load resume.");
        setSaveStatus("Unable to load");
      });

    return () => {
      activeRequest = false;
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    };
  }, [dispatch, onTemplateLoaded, resumeId]);

  const drainSaveQueue = useCallback(async () => {
    if (savingRef.current) return;
    savingRef.current = true;
    try {
      while (pendingContentRef.current) {
        const content = pendingContentRef.current;
        pendingContentRef.current = null;
        const result = await api.replaceResumeContent(
          resumeId,
          content,
          versionRef.current,
        );
        versionRef.current = result.version;
        baseContentRef.current = result.content;
        setSaveStatus("Saved to database");
        onSaveError(null);
      }
    } catch (error) {
      pendingContentRef.current = null;
      if (error instanceof ApiError && error.fieldErrors.length > 0) {
        setSaveStatus("Review highlighted fields to save changes");
        onSaveError(null);
        return;
      }

      const message =
        error instanceof Error ? error.message : "Unable to save resume.";
      const status = message.includes("changed by another request")
        ? "Conflict: another tab changed this resume. Reload to continue."
        : `Save failed: ${message}`;
      setSaveStatus(status);
      onSaveError(status);
    } finally {
      savingRef.current = false;
      if (pendingContentRef.current) void drainSaveQueue();
    }
  }, [onSaveError, resumeId]);

  useEffect(
    () => () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
      if (pendingContentRef.current) void drainSaveQueue();
    },
    [drainSaveQueue],
  );

  useEffect(() => {
    if (!isLoaded) return;
    const content: ResumeContent = {
      ...baseContentRef.current,
      ...resumeState,
    };
    if (
      JSON.stringify(content) === JSON.stringify(baseContentRef.current)
    ) {
      return;
    }

    pendingContentRef.current = content;
    setSaveStatus("Saving...");
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      saveTimerRef.current = null;
      void drainSaveQueue();
    }, 600);
  }, [drainSaveQueue, isLoaded, resumeState]);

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
            aria-label="Back to resumes"
            onClick={onBack}
          >
            <span aria-hidden="true">←</span> My resumes
          </button>
        </div>
        <div className="editor-context">
          <span className="editor-kicker">Resume builder</span>
          <strong>{selectedTemplate} template</strong>
        </div>
        <div className="toolbar-actions">
          <span className="saved-status" role="status">
            <span /> {saveStatus}
          </span>
          <button
            className="preview-button"
            type="button"
            onClick={onPreview}
            disabled={!isLoaded}
          >
            Preview
          </button>
          <AccountMenu user={user} onNavigate={onNavigate} onLogout={onLogout} />
        </div>
      </div>
      {loadError ? (
        <main className="editor-error" role="alert">
          <h1>Could not load this resume</h1>
          <p>{loadError}</p>
          <button type="button" onClick={onBack}>Return to my resumes</button>
        </main>
      ) : !isLoaded ? (
        <main className="editor-error" aria-live="polite">
          <p>Loading your saved resume...</p>
        </main>
      ) : (
        <div className="editor-body">
          <aside className="editor-sidebar">
            <div className="sidebar-intro">
              <span className="editor-kicker">
                Step {activeIndex + 1} of {sections.length}
              </span>
              <h1>Build your resume</h1>
              <p>Your changes are automatically saved to your account.</p>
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

            <SectionEditor title="Certifications" open={active === "Certifications"}>
              <Certifications editable={true} />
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
      )}
    </div>
  );
}

export default ResumeEditorPage;
