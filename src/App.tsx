import React from "react";
import "./App.css";
import Dashboard from "./pages/dashboard";
import Editor from "./pages/editor";
import { Login } from "./pages/login";
import { Registration } from "./pages/registration";
import Preview from "./pages/preview";
import Profile from "./pages/profile";
import { api, ResumeSummary, Template, User } from "./api/client";
import { createDemoResumeContent } from "./dev/demoResumeContent";

type Route =
  | "/"
  | "/dashboard"
  | "/editor"
  | "/own-your-resume"
  | "/preview"
  | "/login"
  | "/registration"
  | "/profile"
  | "/resumes";

function getRoute(): Route {
  const path = window.location.pathname;
  if (/^\/own-your-resume\/[^/]+$/.test(path)) return "/own-your-resume";
  return [
    "/",
    "/dashboard",
    "/editor",
    "/own-your-resume",
    "/preview",
    "/login",
    "/registration",
    "/profile",
    "/resumes",
  ].includes(path)
    ? (path as Route)
    : "/dashboard";
}

function getResumeIdFromPath(): string | null {
  const match = window.location.pathname.match(/^\/own-your-resume\/([^/]+)$/);
  if (!match) return null;
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return null;
  }
}

function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Something went wrong.";
}

async function loadAllResumes() {
  const firstPage = await api.listResumes();
  if (firstPage.pagination.totalPages <= 1) return firstPage.resumes;

  const remainingPages = await Promise.all(
    Array.from({ length: firstPage.pagination.totalPages - 1 }, (_, index) =>
      api.listResumes(
        `?page=${index + 2}&limit=${firstPage.pagination.limit}`,
      ),
    ),
  );
  return firstPage.resumes.concat(...remainingPages.map((page) => page.resumes));
}

function App() {
  const [route, setRoute] = React.useState<Route>(getRoute);
  const [selectedTemplate, setSelectedTemplate] = React.useState(
    () => window.localStorage.getItem("resume-template") || "ats",
  );
  const [resumeId, setResumeId] = React.useState<string | null>(
    () =>
      getResumeIdFromPath() ||
      window.localStorage.getItem("active-resume-id"),
  );
  const [user, setUser] = React.useState<User | null>(null);
  const [templates, setTemplates] = React.useState<Template[]>([]);
  const [resumes, setResumes] = React.useState<ResumeSummary[]>([]);
  const [isReady, setIsReady] = React.useState(false);
  const [isLoadingResumes, setIsLoadingResumes] = React.useState(false);
  const [apiError, setApiError] = React.useState<string | null>(null);

  const navigate = React.useCallback((nextRoute: Route, nextResumeId?: string) => {
    const path =
      nextRoute === "/own-your-resume" && nextResumeId
        ? `/own-your-resume/${encodeURIComponent(nextResumeId)}`
        : nextRoute;
    window.history.pushState({}, "", path);
    setRoute(nextRoute);
  }, []);

  const loadResumes = React.useCallback(async () => {
    setIsLoadingResumes(true);
    try {
      setResumes(await loadAllResumes());
      setApiError(null);
    } catch (error) {
      setApiError(errorMessage(error));
    } finally {
      setIsLoadingResumes(false);
    }
  }, []);

  React.useEffect(() => {
    let active = true;
    const initialRoute = getRoute();
    const initialize = async () => {
      const oauthCode = new URLSearchParams(
        window.location.hash.slice(1),
      ).get("oauth_code");
      if (oauthCode) {
        console.info("[OAuth] Callback received an exchange code");
        try {
          const currentUser = await api.exchangeOAuthCode(oauthCode);
          console.info("[OAuth] Code exchange succeeded");
          window.history.replaceState({}, "", "/");
          const [templateResult, allResumes] = await Promise.all([
            api.listTemplates(),
            loadAllResumes(),
          ]);
          if (!active) return;
          setTemplates(templateResult);
          setUser(currentUser);
          setResumes(allResumes);
        } catch (error) {
          console.error("[OAuth] Callback completion failed", {
            error: error instanceof Error ? error.message : "Unknown error",
          });
          if (active) {
            setApiError(errorMessage(error));
            setRoute("/login");
            window.history.replaceState({}, "", "/login?oauth_error=provider");
          }
        } finally {
          if (active) setIsReady(true);
        }
        return;
      }

      if (initialRoute === "/login" || initialRoute === "/registration") {
        setIsReady(true);
        return;
      }

      try {
        const [templateResult, currentUser] = await Promise.all([
          api.listTemplates(),
          api.restoreSession(),
        ]);
        if (!active) return;
        setTemplates(templateResult);
        setUser(currentUser);
        if (currentUser) {
          const allResumes = await loadAllResumes();
          if (active) setResumes(allResumes);
        }
      } catch (error) {
        if (active) setApiError(errorMessage(error));
      } finally {
        if (active) setIsReady(true);
      }
    };
    void initialize();
    return () => {
      active = false;
    };
  }, []);

  React.useEffect(() => {
    const handlePopState = () => {
      const pathResumeId = getResumeIdFromPath();
      if (pathResumeId) setActiveResume(pathResumeId);
      setRoute(getRoute());
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const setActiveResume = (id: string | null) => {
    setResumeId(id);
    if (id) window.localStorage.setItem("active-resume-id", id);
    else window.localStorage.removeItem("active-resume-id");
  };

  const chooseTemplate = React.useCallback((templateId: string) => {
    setSelectedTemplate(templateId);
    window.localStorage.setItem("resume-template", templateId);
  }, []);

  const createAndOpenResume = async (templateId = selectedTemplate) => {
    if (!user) {
      navigate("/login");
      return;
    }
    try {
      setApiError(null);
      const resume = await api.createResume({
        templateKey: templateId,
        ...(import.meta.env.DEV
          ? { content: createDemoResumeContent() }
          : {}),
      });
      setActiveResume(resume.id);
      navigate("/own-your-resume", resume.id);
      await loadResumes();
    } catch (error) {
      setApiError(errorMessage(error));
    }
  };

  const selectTemplateAndOpen = async (templateId: string) => {
    chooseTemplate(templateId);
    await createAndOpenResume(templateId);
  };

  const openResume = (resume: ResumeSummary) => {
    setActiveResume(resume.id);
    navigate("/own-your-resume", resume.id);
  };

  const duplicateResume = async (resume: ResumeSummary) => {
    try {
      await api.duplicateResume(resume.id);
      await loadResumes();
    } catch (error) {
      setApiError(errorMessage(error));
    }
  };

  const deleteResume = async (resume: ResumeSummary) => {
    if (!window.confirm(`Delete "${resume.title}"? This cannot be undone.`)) {
      return;
    }
    try {
      await api.deleteResume(resume.id);
      if (resumeId === resume.id) setActiveResume(null);
      await loadResumes();
    } catch (error) {
      setApiError(errorMessage(error));
    }
  };

  const handleLogin = async (email: string, password: string) => {
    const authenticatedUser = await api.login(email, password);
    setUser(authenticatedUser);
    await loadResumes();
    try {
      setTemplates(await api.listTemplates());
      setApiError(null);
    } catch (error) {
      setApiError(errorMessage(error));
    }
    navigate("/dashboard");
  };

  const handleRegistration = async (formData: {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
  }) => {
    await api.register(formData);
    await api.logout();
    setUser(null);
    setResumes([]);
    setActiveResume(null);
    navigate("/login");
  };

  const handleLogout = async () => {
    try {
      await api.logout();
      setUser(null);
      setResumes([]);
      setActiveResume(null);
      navigate("/dashboard");
    } catch (error) {
      setApiError(errorMessage(error));
    }
  };

  const recordExport = async () => {
    if (!resumeId) throw new Error("Open a saved resume before exporting it.");
    await api.createResumeExport(resumeId);
  };

  if (!isReady) {
    return <main className="app-loading">Connecting to your resume workspace...</main>;
  }

  if (
    (route === "/editor" ||
      route === "/own-your-resume" ||
      route === "/preview" ||
      route === "/profile" ||
      route === "/resumes") &&
    !user
  ) {
    return (
      <Login
        onSubmit={async (email, password) => {
          await handleLogin(email, password);
        }}
      />
    );
  }

  return (
    <div className="App">
      {route === "/editor" || route === "/own-your-resume" ? (
        resumeId ? (
          <Editor
            key={resumeId}
            resumeId={resumeId}
            selectedTemplate={selectedTemplate}
            onTemplateLoaded={chooseTemplate}
            onSaveError={setApiError}
            onBack={() => navigate("/dashboard")}
            onPreview={() => navigate("/preview")}
            user={user}
            onNavigate={navigate}
            onLogout={handleLogout}
          />
        ) : (
          <Dashboard
            selectedTemplate={selectedTemplate}
            templates={templates}
            resumes={resumes}
            user={user}
            isLoading={isLoadingResumes}
            error={apiError}
            onSelectTemplate={selectTemplateAndOpen}
            onStartEditing={createAndOpenResume}
            onOpenResume={openResume}
            onDuplicateResume={duplicateResume}
            onDeleteResume={deleteResume}
            onLogout={handleLogout}
            onNavigate={navigate}
          />
        )
      ) : route === "/preview" ? (
        <Preview
          selectedTemplate={selectedTemplate}
          onBack={() => navigate("/dashboard")}
          onEdit={() => navigate("/own-your-resume")}
          onExport={recordExport}
          user={user}
          onNavigate={navigate}
          onLogout={handleLogout}
        />
      ) : route === "/profile" && user ? (
        <Profile
          user={user}
          onNavigate={navigate}
          onLogout={handleLogout}
          onBack={() => navigate("/dashboard")}
        />
      ) : route === "/login" ? (
        <Login onSubmit={handleLogin} />
      ) : route === "/registration" ? (
        <Registration onSubmit={handleRegistration} />
      ) : (
        <Dashboard
          selectedTemplate={selectedTemplate}
          templates={templates}
          resumes={resumes}
          user={user}
          isLoading={isLoadingResumes}
          error={apiError}
          onSelectTemplate={selectTemplateAndOpen}
          onStartEditing={createAndOpenResume}
          onOpenResume={openResume}
          onDuplicateResume={duplicateResume}
          onDeleteResume={deleteResume}
          onLogout={handleLogout}
          onNavigate={navigate}
          showResumesOnly={route === "/resumes"}
        />
      )}
    </div>
  );
}

export default App;
