import React from "react";
import "./App.css";
import Dashboard from "./pages/dashboard";
import Editor from "./pages/editor";
import { Login } from "./pages/login";
import { Registration } from "./pages/registration";
import Preview from "./pages/preview";

type Route =
  | "/"
  | "/dashboard"
  | "/editor"
  | "/preview"
  | "/login"
  | "/registration";

function getRoute(): Route {
  const path = window.location.pathname;
  return [
    "/",
    "/dashboard",
    "/editor",
    "/preview",
    "/login",
    "/registration",
  ].includes(path)
    ? (path as Route)
    : "/dashboard";
}

function App() {
  const [route, setRoute] = React.useState<Route>(getRoute);
  const [selectedTemplate, setSelectedTemplate] = React.useState(
    () => window.localStorage.getItem("resume-template") || "ats",
  );

  const chooseTemplate = (templateId: string) => {
    setSelectedTemplate(templateId);
    window.localStorage.setItem("resume-template", templateId);
    window.history.pushState({}, "", "/editor");
    setRoute("/editor");
  };

  const navigate = (nextRoute: Route) => {
    window.history.pushState({}, "", nextRoute);
    setRoute(nextRoute);
  };

  React.useEffect(() => {
    const handlePopState = () => setRoute(getRoute());
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  return (
    <div className="App">
      {route === "/editor" ? (
        <Editor
          selectedTemplate={selectedTemplate}
          onBack={() => navigate("/dashboard")}
          onPreview={() => navigate("/preview")}
        />
      ) : route === "/preview" ? (
        <Preview
          selectedTemplate={selectedTemplate}
          onBack={() => navigate("/dashboard")}
          onEdit={() => navigate("/editor")}
        />
      ) : route === "/login" ? (
        <Login />
      ) : route === "/registration" ? (
        <Registration />
      ) : (
        <Dashboard
          selectedTemplate={selectedTemplate}
          onSelectTemplate={chooseTemplate}
          onStartEditing={() => navigate("/editor")}
          onNavigate={navigate}
        />
      )}
    </div>
  );
}

export default App;
