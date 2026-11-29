import React from "react";
import BrandMark from "../../common/brandMark";
import AccountMenu from "../../component/accountMenu";
import { ResumeSummary, Template as ApiTemplate, User } from "../../api/client";
import "./dashboard.css";

type DashboardTemplate = {
  id: string;
  name: string;
  description: string;
  accent: string;
  layout: "ats" | "sidebar" | "modern";
};

type DashboardProps = {
  selectedTemplate: string;
  templates: ApiTemplate[];
  resumes: ResumeSummary[];
  user: User | null;
  isLoading: boolean;
  error: string | null;
  showResumesOnly?: boolean;
  onSelectTemplate: (templateId: string) => void;
  onStartEditing: () => void;
  onOpenResume: (resume: ResumeSummary) => void;
  onDuplicateResume: (resume: ResumeSummary) => void;
  onDeleteResume: (resume: ResumeSummary) => void;
  onLogout: () => void;
  onNavigate: (
    route: "/" | "/login" | "/registration" | "/profile" | "/resumes",
  ) => void;
};

const templateLayout = (slug: string): DashboardTemplate["layout"] =>
  slug === "sidebar" ? "sidebar" : slug === "modern" ? "modern" : "ats";

const templateAccent = (slug: string) =>
  slug === "sidebar" ? "blue" : slug === "modern" ? "green" : "charcoal";

function AtsPreview() {
  return (
    <div className="ats-document">
      <div className="ats-name">Olivia Bennett</div>
      <div className="ats-contact">
        first.last@resumeworded.com | +1 (123) 456789 | San Francisco, CA
      </div>
      <div className="ats-heading">Experience</div>
      <div className="ats-job">
        <strong>Resume Worded &amp; Co.</strong>
        <b>Oct 2017 – Present</b>
        <span>
          Financial Data Analyst, Business Development &amp; Operations
        </span>
        <em>San Francisco, CA</em>
        <ul>
          <li>
            Managed cross-functional team of 10 in 3 locations (Palo Alto,
            Austin and New York), ranging from entry-level analysts to vice
            presidents, and collaborated with business development, data
            analysis, operations, and marketing.
          </li>
          <li>
            Launched Miami office with lead Director and recruited and managed
            new team of 10 employees; grew office revenue by 20% in first nine
            months.
          </li>
          <li>
            Designed training and peer-mentoring programs for the incoming class
            of 25 analysts in 2017; reduced onboarding time for new hires by
            50%.
          </li>
          <li>
            Achieved $200K reduction in department overspend by establishing ROI
            metrics and budget controls to improve prioritisation of the $4MM
            department budget.
          </li>
          <li>
            Notes: Your most recent experience should have the most detail;
            avoid using more than 6 bullet points per experience.
          </li>
        </ul>
      </div>
      <div className="ats-job">
        <strong>Instamake</strong>
        <b>Jun 2015 – Oct 2017</b>
        <span>Associate Product Manager</span>
        <em>San Francisco, CA</em>
        <ul>
          <li>
            Spearheaded a major pricing restructure by redirecting focus on
            consumer willingness to pay instead of product cost; implemented a
            three-tiered pricing model which increased average sale 35% and
            margin 12%.
          </li>
          <li>
            Promoted within 12 months due to strong performance and
            organizational impact (1 year ahead of schedule).
          </li>
          <li>
            Identified steps to reduce return rates by 10% resulting in an
            additional $75k cost savings.
          </li>
        </ul>
      </div>
      <div className="ats-job mini-job">
        <strong>Resume Worded &amp; Co.</strong>
        <b>Jun 2011 – May 2013</b>
        <span>Associate Product Manager</span>
        <em>Austin, TX</em>
        <ul>
          <li>
            Analyzed data from 25000 monthly active users and used outputs to
            guide marketing and product strategies; increased app engagement
            time by 2x, 30% decrease in drop off rate, and 3x shares on social
            media.
          </li>
          <li>
            Drove redevelopment of internal tracking system in use by 25
            employees, resulting in new features, reduction of 20% in save/load
            time and 15% operation time.
          </li>
        </ul>
      </div>
      <div className="ats-heading">Education</div>
      <div className="ats-job compact-job">
        <strong>Resume Worded Business School</strong>
        <b>May 2015</b>
        <span>
          Master of Business Administration Candidate; Major in Business
          Analytics
        </span>
        <em>Austin, TX</em>
        <ul>
          <li>
            Awards: Bill &amp; Melinda Gates Foundation fellow (only 5 awarded
            to class), Director&apos;s List 2017 (top 10%).
          </li>
          <li>
            Leadership: Resume Worded Investment Club (Board Member), Consulting
            Club (Engagement Manager).
          </li>
        </ul>
      </div>
      <div className="ats-job compact-job">
        <strong>Resume Worded University</strong>
        <b>May 2011</b>
        <span>
          Master of Business Administration Candidate; Major in Business
          Analytics
        </span>
        <em>San Francisco, CA</em>
        <ul>
          <li>
            Note: Your education section can be much shorter than this; only add
            bullet points to your education if they add value to your overall
            experience.
          </li>
        </ul>
      </div>
      <div className="ats-heading">Other</div>
      <div className="ats-bullets">
        • <b>Technical Skills:</b> R, Visual Basic, Microsoft SQL Server,
        Tableau, SQL, Financial Modeling, Python
        <br />• <b>Certifications &amp; Training:</b> Certified Scrum Master,
        Passed Resume Worded examinations
        <br />• <b>Languages:</b> English (native), Spanish (fluent), Chinese
        (intermediate)
      </div>
    </div>
  );
}

function SidebarPreview() {
  return (
    <>
      <aside className="preview-sidebar">
        <div className="preview-avatar">MA</div>
        <div className="preview-side-heading">Contact</div>
        <p className="preview-side-text">
          <b>Phone</b>
          <br />
          123-456-7890
          <br />
          <br />
          <b>Email</b>
          <br />
          hello@reallygreatsite.com
          <br />
          <br />
          <b>Address</b>
          <br />
          123 Anywhere St., Any City
        </p>
        <div className="preview-side-heading second-label">Education</div>
        <p className="preview-side-text">
          2020 - 2023
          <br />
          <b>Bachelor of Business Management</b>
          <br />
          Borcelle University
          <br />
          <br />
          2012 - 2016
          <br />
          <b>Bachelor of Business Management</b>
          <br />
          Borcelle University
        </p>
        <div className="preview-side-heading second-label">Expertise</div>
        <p className="preview-side-text preview-bullets">
          • UI/UX
          <br />• Visual Design
          <br />• Wireframes
          <br />• Storyboards
          <br />• User Flows
          <br />• Process Flows
        </p>
        <div className="preview-side-heading second-label">Language</div>
        <p className="preview-side-text">
          <b>English</b>
          <br />
          <b>Spanish</b>
        </p>
      </aside>
      <div className="preview-content">
        <div className="profile-document">
          <div className="profile-name">Mariana Anderson</div>
          <div className="profile-role">Marketing Manager</div>
          <p className="profile-summary">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc sit
            amet sem nec risus egestas accumsan. In enim nunc, tincidunt ut quam
            eget, luctus sollicitudin neque.
          </p>
          <div className="profile-heading">Experience</div>
          <div className="profile-job">
            <b>2022 - 2025</b>
            <span>Ginyard International Co. | 123 Anywhere St., Any City</span>
            <strong>Marketing Manager</strong>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
              pharetra in lorem at laoreet. Donec hendrerit libero eget est
              tempor.
            </p>
          </div>
          <div className="profile-job">
            <b>2020 - 2022</b>
            <span>Ginyard International Co. | 123 Anywhere St., Any City</span>
            <strong>Inside Sales Representative</strong>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
              pharetra in lorem at laoreet.
            </p>
          </div>
          <div className="profile-job">
            <b>2018 - 2020</b>
            <span>Ginyard International Co. | 123 Anywhere St., Any City</span>
            <strong>Inside Sales Representative</strong>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec
              risus arcu, tristique et sollicitudin blandit.
            </p>
          </div>
          <div className="profile-heading">Reference</div>
          <div className="profile-reference">
            <span>
              <b>Harumi Kobayashi</b>
              <br />
              Wardiere Inc. / CEO
              <br />
              <small>
                Phone: 123-456-7890
                <br />
                Email: hello@reallygreatsite.com
              </small>
            </span>
            <span>
              <b>Bailey Dupont</b>
              <br />
              Wardiere Inc. / CEO
              <br />
              <small>
                Phone: 123-456-7890
                <br />
                Email: hello@reallygreatsite.com
              </small>
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

function ModernPreview() {
  return (
    <div className="preview-content">
      <div className="modern-document">
        <header className="modern-header modern-profile-header">
          <div className="modern-photo">SS</div>
          <div>
            <div className="modern-name">SHARYA SINGH</div>
            <div className="modern-role">Web Designer</div>
            <div className="modern-contact">
              ☎ +123-456-7890　✉ hello@reallygreatsite.com　◎
              www.reallygreatsite.com
            </div>
          </div>
        </header>
        <section className="modern-full-section">
          <div className="modern-full-heading">About Me</div>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </p>
        </section>
        <section className="modern-full-section modern-education-grid">
          <div className="modern-full-heading">Education</div>
          <div className="modern-record">
            <span>
              2020 - 2023
              <br />
              Wardiere University
            </span>
            <strong>Master of IT Management</strong>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc sit
              amet sem nec risus egestas accumsan.
            </p>
          </div>
          <div className="modern-record">
            <span>
              2016 - 2020
              <br />
              Borcelle University
            </span>
            <strong>Bachelor of Art and Design</strong>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc sit
              amet sem nec risus egestas.
            </p>
          </div>
          <div className="modern-record">
            <span>
              2012 - 2016
              <br />
              Wardiere High School
            </span>
            <strong>Major Of Art and Design</strong>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc sit
              amet sem nec risus egestas.
            </p>
          </div>
        </section>
        <section className="modern-full-section">
          <div className="modern-full-heading">Experience</div>
          <div className="modern-record">
            <span>
              2020 - 2023
              <br />
              Wardiere Company
            </span>
            <strong>Web Designer</strong>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc sit
              amet sem nec risus egestas accumsan. In enim nunc, tincidunt ut
              quam eget.
            </p>
          </div>
          <div className="modern-record">
            <span>
              2016 - 2020
              <br />
              Borcelle Studio
            </span>
            <strong>Web Designer</strong>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc sit
              amet sem nec risus egestas accumsan.
            </p>
          </div>
        </section>
        <section className="modern-full-section">
          <div className="modern-full-heading">Skills</div>
          <div className="modern-skills-grid">
            <span>• Web Design Tools</span>
            <span>• Web Accessibility</span>
            <span>• Color Theory</span>
            <span>• UI/UX Design</span>
            <span>• Front-End</span>
            <span>• Version Control</span>
            <span>• SEO Fundamentals</span>
            <span>• Typography</span>
          </div>
        </section>
        <section className="modern-full-section modern-references">
          <div className="modern-full-heading">References</div>
          <div>
            <b>Niranjan Devi</b>
            <br />
            CEO of Wardiere Company
          </div>
          <div>
            <b>Aarya Agarwal</b>
            <br />
            HRD of Wardiere Company
          </div>
        </section>
      </div>
    </div>
  );
}

function TemplatePreview({
  layout,
  accent,
}: Pick<DashboardTemplate, "layout" | "accent">) {
  return (
    <div
      className={`template-preview preview-layout-${layout} accent-${accent}`}
      aria-hidden="true"
    >
      {layout === "ats" && (
        <div className="preview-content">
          <AtsPreview />
        </div>
      )}
      {layout === "sidebar" && <SidebarPreview />}
      {layout === "modern" && <ModernPreview />}
      <div className="preview-type">
        {layout === "ats"
          ? "ATS compatible"
          : layout === "sidebar"
            ? "Two column"
            : "Modern"}
      </div>
    </div>
  );
}

export default function Dashboard({
  selectedTemplate,
  templates,
  resumes,
  user,
  isLoading,
  error,
  onSelectTemplate,
  onStartEditing,
  onOpenResume,
  onDuplicateResume,
  onDeleteResume,
  onLogout,
  onNavigate,
  showResumesOnly = false,
}: DashboardProps) {
  return (
    <main className="dashboard-shell">
      <header className="dashboard-header">
        <a className="brand" href="/" aria-label="Resume studio home">
          <BrandMark />
          <span>resume studio</span>
        </a>
        {user ? (
          <div className="dashboard-account-actions">
            {showResumesOnly && (
              <button
                className="dashboard-templates-button"
                type="button"
                onClick={() => onNavigate("/")}
              >
                Templates
              </button>
            )}
            <AccountMenu user={user} onNavigate={onNavigate} onLogout={onLogout} />
          </div>
        ) : (
          <>
            <div className="header-status">
              <span className="status-dot" />
              Your workspace is ready
            </div>
            <nav className="dashboard-nav" aria-label="Account navigation">
              <button type="button" onClick={() => onNavigate("/login")}>
                Log in
              </button>
              <button type="button" onClick={() => onNavigate("/registration")}>
                Create account
              </button>
            </nav>
          </>
        )}
      </header>
      {error && <p className="dashboard-error" role="alert">{error}</p>}
      {!showResumesOnly && (
        <>
          <section className="dashboard-intro">
            <p className="eyebrow">Start with the shape of your story</p>
            <h1>Choose a template that feels like you.</h1>
            <p className="intro-copy">
              Pick a visual direction now. You can change your content and come back
              to this choice anytime.
            </p>
          </section>
          <section className="template-grid" aria-label="Resume templates">
            {templates.map((apiTemplate) => {
              const template: DashboardTemplate = {
                id: apiTemplate.slug,
                name: apiTemplate.name,
                description: apiTemplate.description,
                accent: templateAccent(apiTemplate.slug),
                layout: templateLayout(apiTemplate.slug),
              };
              const isSelected = selectedTemplate === template.id;
              return (
                <button
                  className={`template-card ${isSelected ? "is-selected" : ""}`}
                  key={template.id}
                  type="button"
                  onClick={() => onSelectTemplate(template.id)}
                  aria-pressed={isSelected}
                >
                  <div className="preview-wrap">
                    <TemplatePreview
                      layout={template.layout}
                      accent={template.accent}
                    />
                    <span className="selection-indicator">
                      {isSelected ? "Selected" : "Select"}
                    </span>
                  </div>
                  <div className="template-card-footer">
                    <div>
                      <h2>{template.name}</h2>
                      <p>{template.description}</p>
                    </div>
                    <span className="arrow" aria-hidden="true">
                      ↗
                    </span>
                  </div>
                </button>
              );
            })}
          </section>
        </>
      )}
      {showResumesOnly && (
        <section className="resume-library" aria-labelledby="resume-library-title">
          <div className="resume-library-heading">
            <div>
              <p className="eyebrow">Your library</p>
              <h2 id="resume-library-title">All resumes</h2>
            </div>
            <span>{user ? `${resumes.length} saved` : "Sign in to sync your work"}</span>
          </div>
          {isLoading ? (
            <p>Loading your resumes...</p>
          ) : resumes.length === 0 ? (
            <p className="resume-library-empty">
              {user
                ? "Your saved resumes will appear here."
                : "Create an account or sign in to save your resume to the database."}
            </p>
          ) : (
            <div className="resume-list">
              {resumes.map((resume) => (
                <article className="resume-list-item" key={resume.id}>
                  <button
                    type="button"
                    className="resume-open-button"
                    onClick={() => onOpenResume(resume)}
                  >
                    <strong>{resume.title}</strong>
                    <span>
                      {resume.template?.name ?? "Resume"} · Updated{" "}
                      {new Date(resume.updatedAt).toLocaleDateString()}
                    </span>
                  </button>
                  <div className="resume-item-actions">
                    <button type="button" onClick={() => onDuplicateResume(resume)}>
                      Duplicate
                    </button>
                    <button type="button" onClick={() => onDeleteResume(resume)}>
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}
      {!showResumesOnly && (
        <footer className="dashboard-footer">
          <p>
            <strong>{templates.length} templates</strong> · Built for clear, memorable applications
          </p>
          <button className="start-button" type="button" onClick={onStartEditing} disabled={templates.length === 0}>
            Continue to editor <span aria-hidden="true">→</span>
          </button>
        </footer>
      )}
    </main>
  );
}
