import React, { useLayoutEffect, useState } from "react";

import "./basic.css";
import WorkExperience from "../../component/workExperience";
import Education from "../../component/education";
import Skills from "../../component/skills";
import Projects from "../../component/projects";
import Achievement from "../../component/achievements";
import Languages from "../../component/language";
import Certifications from "../../component/certifications";
import ContactDetails from "../../component/contactDetails";
import HeaderDetails from "../../component/header/headerDetails";
import { useAppSelector } from "../../store/root";

type BasicTemplateProps = {
  selectedTemplate?: string;
};

type SectionKey =
  | "skills"
  | "workExperience"
  | "education"
  | "projects"
  | "achievements"
  | "languages"
  | "certifications";

type SectionSlice = {
  key: SectionKey;
  startIndex: number;
  endIndex: number;
  showTitle: boolean;
};

type ResumePage = SectionSlice[];

type SectionDefinition = {
  key: SectionKey;
  selector: string;
  itemSelector: string;
};

const sidebarLeftSectionKeys = new Set<SectionKey>([
  "skills",
  "education",
  "languages",
]);

const defaultSectionDefinitions: SectionDefinition[] = [
  { key: "skills", selector: ".skills", itemSelector: ".element-item" },
  {
    key: "workExperience",
    selector: ".work-experience",
    itemSelector: ".organisation-details",
  },
  {
    key: "education",
    selector: ".education",
    itemSelector: ".education-detail",
  },
  { key: "projects", selector: ".projects", itemSelector: ".project-item" },
  { key: "certifications", selector: ".certifications", itemSelector: ".certification-item" },
  {
    key: "achievements",
    selector: ".achievements",
    itemSelector: ".achievement-item",
  },
  { key: "languages", selector: ".languages", itemSelector: ".element-item" },
];

const getSectionDefinitions = (template: string): SectionDefinition[] => {
  if (template === "sidebar") {
    const definitions = new Map(
      defaultSectionDefinitions.map((definition) => [
        definition.key,
        definition,
      ]),
    );
    return [
      definitions.get("skills")!,
      definitions.get("education")!,
      definitions.get("languages")!,
      definitions.get("workExperience")!,
      definitions.get("projects")!,
      definitions.get("certifications")!,
      definitions.get("achievements")!,
    ];
  }

  if (template === "modern") {
    const definitions = new Map(
      defaultSectionDefinitions.map((definition) => [
        definition.key,
        definition,
      ]),
    );
    return [
      definitions.get("education")!,
      definitions.get("workExperience")!,
      definitions.get("skills")!,
      definitions.get("projects")!,
      definitions.get("certifications")!,
      definitions.get("achievements")!,
      definitions.get("languages")!,
    ];
  }

  return defaultSectionDefinitions;
};

const getOuterHeight = (element: HTMLElement) => {
  const styles = window.getComputedStyle(element);
  return (
    element.getBoundingClientRect().height +
    parseFloat(styles.marginTop) +
    parseFloat(styles.marginBottom)
  );
};

const getContinuationContentPadding = (content: HTMLElement) => {
  content.classList.add("resume-paper-continuation");
  const padding = parseFloat(window.getComputedStyle(content).paddingTop);
  content.classList.remove("resume-paper-continuation");
  return padding;
};

const getSectionItems = (
  measurementPaper: HTMLElement,
  definition: SectionDefinition,
) => {
  const section = measurementPaper.querySelector(
    definition.selector,
  ) as HTMLElement;
  if (!section) return null;

  return {
    section,
    title: section.querySelector(".title") as HTMLElement,
    items: Array.from(
      section.querySelectorAll(`:scope ${definition.itemSelector}`),
    ) as HTMLElement[],
  };
};

const buildSidebarPageSlices = (measurementRoot: HTMLElement): ResumePage[] => {
  const measurementPaper = measurementRoot.querySelector(
    ".resume-paper",
  ) as HTMLElement;
  const header = measurementPaper.querySelector(
    ".resume-paper-header",
  ) as HTMLElement;
  const pageHeight = 1122;
  const paperStyles = window.getComputedStyle(measurementPaper);
  const verticalPadding =
    parseFloat(paperStyles.paddingTop) + parseFloat(paperStyles.paddingBottom);
  const contentGap = 15;
  const firstPageHeight = pageHeight - verticalPadding - getOuterHeight(header);
  const profileDetails = header.querySelector(".header") as HTMLElement;
  const firstPageRightHeight =
    pageHeight - verticalPadding - getOuterHeight(profileDetails) - contentGap;
  const pages: ResumePage[] = [[]];
  const remainingLeft: number[] = [firstPageHeight];
  const remainingRight: number[] = [firstPageRightHeight];
  const hasLeftContent: boolean[] = [false];
  const hasRightContent: boolean[] = [false];
  const leftKeys = new Set<SectionKey>(["skills", "education", "languages"]);
  let nextLeftPage = 0;
  let nextRightPage = 0;

  const ensurePage = (pageIndex: number) => {
    while (pages.length <= pageIndex) {
      pages.push([]);
      remainingLeft.push(pageHeight - verticalPadding);
      remainingRight.push(pageHeight - verticalPadding);
      hasLeftContent.push(false);
      hasRightContent.push(false);
    }
  };

  getSectionDefinitions("sidebar").forEach((definition) => {
    const sectionData = getSectionItems(measurementPaper, definition);
    if (!sectionData || sectionData.items.length === 0) return;

    const isLeftColumn = leftKeys.has(definition.key);
    const remaining = isLeftColumn ? remainingLeft : remainingRight;
    const hasContent = isLeftColumn ? hasLeftContent : hasRightContent;
    let itemIndex = 0;
    let pageIndex = isLeftColumn ? nextLeftPage : nextRightPage;

    while (itemIndex < sectionData.items.length) {
      ensurePage(pageIndex);
      const titleHeight =
        itemIndex === 0 && sectionData.title
          ? getOuterHeight(sectionData.title)
          : 0;
      const sectionGap = hasContent[pageIndex] ? contentGap : 0;
      const available = remaining[pageIndex] - sectionGap - titleHeight;

      let endIndex = itemIndex;
      let consumedHeight = 0;

      while (endIndex < sectionData.items.length) {
        const itemHeight = getOuterHeight(sectionData.items[endIndex]);
        if (
          endIndex === itemIndex &&
          hasContent[pageIndex] &&
          itemHeight > available
        ) {
          break;
        }
        if (endIndex > itemIndex && consumedHeight + itemHeight > available) {
          break;
        }
        consumedHeight += itemHeight;
        endIndex += 1;
      }

      if (
        endIndex === sectionData.items.length &&
        itemIndex === 0 &&
        !isLeftColumn
      ) {
        consumedHeight = Math.max(
          consumedHeight,
          getOuterHeight(sectionData.section) - titleHeight,
        );
      }

      if (endIndex === itemIndex) {
        pageIndex += 1;
        continue;
      }

      remaining[pageIndex] -= sectionGap + titleHeight + consumedHeight;
      hasContent[pageIndex] = true;
      pages[pageIndex].push({
        key: definition.key,
        startIndex: itemIndex,
        endIndex,
        showTitle: itemIndex === 0,
      });
      itemIndex = endIndex;

      if (itemIndex < sectionData.items.length) pageIndex += 1;
    }

    if (isLeftColumn) {
      nextLeftPage = pageIndex;
    } else {
      nextRightPage = pageIndex;
    }
  });

  return pages.filter((page) => page.length > 0);
};

const buildPageSlices = (
  measurementRoot: HTMLElement,
  selectedTemplate: string,
): ResumePage[] => {
  if (selectedTemplate === "sidebar") {
    return buildSidebarPageSlices(measurementRoot);
  }

  const measurementPaper = measurementRoot.querySelector(
    ".resume-paper",
  ) as HTMLElement;
  const header = measurementPaper.querySelector(
    ".resume-paper-header",
  ) as HTMLElement;
  const pageHeight = 1122;
  const paperStyles = window.getComputedStyle(measurementPaper);
  const verticalPadding =
    parseFloat(paperStyles.paddingTop) + parseFloat(paperStyles.paddingBottom);
  const contentGap = selectedTemplate === "modern" ? 12 : 15;
  const measurementContent = measurementPaper.querySelector(
    ".resume-paper-content",
  ) as HTMLElement;
  const firstPageContentPadding =
    selectedTemplate === "modern"
      ? parseFloat(window.getComputedStyle(measurementContent).paddingTop)
      : 0;
  const continuationContentPadding =
    selectedTemplate === "modern"
      ? getContinuationContentPadding(measurementContent)
      : 0;
  const aboutSection =
    selectedTemplate === "modern"
      ? (measurementContent.querySelector(".modern-about") as HTMLElement | null)
      : null;
  const pages: ResumePage[] = [];
  let currentPage: ResumePage = [];
  let currentPageHasContent = Boolean(aboutSection);
  let remainingHeight =
    pageHeight -
    verticalPadding -
    getOuterHeight(header) -
    firstPageContentPadding -
    (aboutSection ? getOuterHeight(aboutSection) + contentGap : 0);

  const startNewPage = () => {
    if (currentPage.length > 0 || currentPageHasContent) {
      pages.push(currentPage);
    }
    currentPage = [];
    currentPageHasContent = false;
    remainingHeight =
      pageHeight - verticalPadding - continuationContentPadding;
  };

  getSectionDefinitions(selectedTemplate).forEach(
    ({ key, selector, itemSelector }) => {
      const section = measurementPaper.querySelector(selector) as HTMLElement;
      if (!section) return;

      const title = section.querySelector(":scope > .title") as HTMLElement;
      const items = Array.from(
        section.querySelectorAll(`:scope ${itemSelector}`),
      ) as HTMLElement[];
      let itemIndex = 0;

      while (itemIndex < items.length) {
        const isContinuation = itemIndex > 0;
        const titleHeight =
          !isContinuation && title ? getOuterHeight(title) : 0;
        const sectionGap = currentPage.length > 0 ? contentGap : 0;
        const firstItemHeight = getOuterHeight(items[itemIndex]);

        if (
          currentPageHasContent &&
          sectionGap + titleHeight + firstItemHeight > remainingHeight
        ) {
          startNewPage();
          continue;
        }

        remainingHeight -= sectionGap + titleHeight;
        const startIndex = itemIndex;
        let consumedHeight = 0;

        while (itemIndex < items.length) {
          const itemHeight = getOuterHeight(items[itemIndex]);
          if (
            itemIndex > startIndex &&
            consumedHeight + itemHeight > remainingHeight
          ) {
            break;
          }
          consumedHeight += itemHeight;
          itemIndex += 1;
        }

        if (itemIndex === startIndex) {
          startNewPage();
          continue;
        }

        currentPage.push({
          key,
          startIndex,
          endIndex: itemIndex,
          showTitle: !isContinuation,
        });
        currentPageHasContent = true;
        remainingHeight -= consumedHeight;

        if (itemIndex < items.length) startNewPage();
      }
    },
  );

  if (currentPage.length > 0 || currentPageHasContent) {
    pages.push(currentPage);
  }
  return pages;
};

const renderSection = (slice: SectionSlice) => {
  const props = {
    startIndex: slice.startIndex,
    endIndex: slice.endIndex,
    showTitle: slice.showTitle,
  };

  switch (slice.key) {
    case "skills":
      return <Skills {...props} />;
    case "workExperience":
      return <WorkExperience {...props} />;
    case "education":
      return <Education {...props} />;
    case "projects":
      return <Projects {...props} />;
    case "achievements":
      return <Achievement {...props} />;
    case "languages":
      return <Languages {...props} />;
    case "certifications":
      return <Certifications {...props} />;
    default:
      return null;
  }
};

export const BasicTemplate: React.FC<BasicTemplateProps> = ({
  selectedTemplate = "ats",
}) => {
  const [pages, setPages] = useState<ResumePage[] | null>(null);
  const skills = useAppSelector((state) => state.skills);
  const workExperience = useAppSelector((state) => state.workExperience);
  const education = useAppSelector((state) => state.education);
  const projects = useAppSelector((state) => state.projects);
  const achievements = useAppSelector((state) => state.achievements);
  const languages = useAppSelector((state) => state.languages);
  const certifications = useAppSelector((state) => state.certifications);
  const header = useAppSelector((state) => state.header);
  const resumeData = {
    skills,
    workExperience,
    education,
    projects,
    achievements,
    languages,
    certifications,
  };
  const paginationKey = JSON.stringify(resumeData);

  useLayoutEffect(() => {
    const measurementRoot = document.querySelector(
      ".resume-measurement",
    ) as HTMLElement | null;
    if (measurementRoot) {
      setPages(buildPageSlices(measurementRoot, selectedTemplate));
    }
  }, [paginationKey, selectedTemplate]);

  return (
    <>
      <div
        className={`resume-measurement resume-template resume-template-${
          selectedTemplate === "sidebar" ? "profile-focus" : selectedTemplate
        }`}
        aria-hidden="true"
      >
        <div className={`resume-paper resume-paper-${selectedTemplate}`}>
          <div className="resume-paper-header">
            {(selectedTemplate === "sidebar" || selectedTemplate === "modern") && (
              <div className="profile-focus-avatar" aria-hidden="true">
                SS
              </div>
            )}
            <HeaderDetails editable={false} />
            <ContactDetails
              editable={false}
              showLabels={selectedTemplate === "sidebar"}
            />
          </div>
          <div className="resume-paper-content">
            {selectedTemplate === "modern" && header.pitch && (
              <section className="modern-about">
                <div className="title">About Me</div>
                <p>{header.pitch}</p>
              </section>
            )}
            <Skills />
            <WorkExperience />
            <Education />
            <Projects />
            <Achievement />
            <Languages />
            <Certifications />
          </div>
        </div>
      </div>

      <div className="resume-pages">
        {pages?.map((page, pageIndex) => (
          <div className="resume-page-shell" key={pageIndex}>
            <div className={`resume-paper resume-paper-${selectedTemplate}`}>
              {pageIndex === 0 && (
                <div className="resume-paper-header">
                  {(selectedTemplate === "sidebar" || selectedTemplate === "modern") && (
                    <div className="profile-focus-avatar" aria-hidden="true">
                      SS
                    </div>
                  )}
                  <HeaderDetails editable={false} />
                  <ContactDetails
                    editable={false}
                    showLabels={selectedTemplate === "sidebar"}
                  />
                </div>
              )}
              <div
                className={`resume-paper-content${
                  pageIndex > 0 ? " resume-paper-continuation" : ""
                }`}
              >
                {selectedTemplate === "sidebar" ? (
                  <>
                    <div className="resume-sidebar-column">
                      {page
                        .filter((slice) =>
                          sidebarLeftSectionKeys.has(slice.key),
                        )
                        .map((slice) => (
                          <React.Fragment
                            key={`${slice.key}-${slice.startIndex}`}
                          >
                            {renderSection(slice)}
                          </React.Fragment>
                        ))}
                    </div>
                    <div className="resume-main-column">
                      {page
                        .filter(
                          (slice) => !sidebarLeftSectionKeys.has(slice.key),
                        )
                        .map((slice) => (
                          <React.Fragment
                            key={`${slice.key}-${slice.startIndex}`}
                          >
                            {renderSection(slice)}
                          </React.Fragment>
                        ))}
                    </div>
                  </>
                ) : selectedTemplate === "modern" ? (
                  <>
                    {pageIndex === 0 && header.pitch && (
                      <section className="modern-about">
                        <div className="title">About Me</div>
                        <p>{header.pitch}</p>
                      </section>
                    )}
                    {page.map((slice) => (
                      <React.Fragment key={`${slice.key}-${slice.startIndex}`}>
                        {slice.key === "achievements" ? (
                          <div className="achievements references-section">
                            <div className="title">References</div>
                            <Achievement
                              startIndex={slice.startIndex}
                              endIndex={slice.endIndex}
                              showTitle={false}
                            />
                          </div>
                        ) : (
                          renderSection(slice)
                        )}
                      </React.Fragment>
                    ))}
                  </>
                ) : (
                  page.map((slice) => (
                    <React.Fragment key={`${slice.key}-${slice.startIndex}`}>
                      {renderSection(slice)}
                    </React.Fragment>
                  ))
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default BasicTemplate;
