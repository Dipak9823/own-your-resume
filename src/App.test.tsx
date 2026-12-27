import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { vi } from "vitest";
import App from "./App";
import { store } from "./store";

const response = (data: unknown, status = 200) =>
  Promise.resolve({
    ok: status >= 200 && status < 300,
    status,
    json: async () => data,
  } as Response);

test("loads templates from the API and shows the resume dashboard", async () => {
  vi.stubGlobal("fetch", vi.fn((input: RequestInfo | URL) => {
    const url = String(input);
    if (url.endsWith("/auth/refresh")) {
      return response({ success: false, message: "Refresh token required" }, 401);
    }
    return response({
      success: true,
      data: {
        templates: [
          {
            id: "template-id",
            name: "ATS Basic",
            slug: "ats",
            description: "An ATS-ready template",
            thumbnailUrl: null,
            configuration: {},
            isPremium: false,
          },
        ],
      },
    });
  }));

  render(<App />);

  expect(
    await screen.findByRole("heading", {
      name: /choose a template that feels like you/i,
    }),
  ).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "ATS Basic" })).toBeInTheDocument();
});

test("does not refresh the session when opening the login page", async () => {
  window.history.replaceState({}, "", "/login");
  vi.stubGlobal("fetch", vi.fn());

  render(<App />);

  expect(
    await screen.findByRole("heading", { name: "Welcome back." }),
  ).toBeInTheDocument();
  expect(globalThis.fetch).not.toHaveBeenCalled();
});

test("exchanges an OAuth callback code and removes it from the browser URL", async () => {
  window.localStorage.clear();
  window.history.replaceState({}, "", "/#oauth_code=one-time-oauth-code-12345678901234567890");
  const fetchMock = vi.fn((input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    if (url.endsWith("/auth/oauth/exchange")) {
      expect(JSON.parse(String(init?.body))).toEqual({
        code: "one-time-oauth-code-12345678901234567890",
      });
      return response({
        success: true,
        data: {
          user: {
            id: "oauth-user-id",
            firstName: "Ada",
            lastName: "Lovelace",
            email: "ada@example.com",
            profileImage: null,
            emailVerified: true,
          },
          accessToken: "oauth-access-token",
        },
      });
    }
    if (url.endsWith("/templates")) {
      return response({ success: true, data: { templates: [] } });
    }
    if (url.endsWith("/resumes")) {
      return response({
        success: true,
        data: {
          resumes: [],
          pagination: { total: 0, page: 1, limit: 20, totalPages: 0 },
        },
      });
    }
    throw new Error(`Unexpected API request: ${url}`);
  });
  vi.stubGlobal("fetch", fetchMock);

  render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );

  expect(
    await screen.findByRole("heading", {
      name: /choose a template that feels like you/i,
    }),
  ).toBeInTheDocument();
  expect(window.location.hash).toBe("");
  expect(fetchMock).toHaveBeenCalledWith(
    expect.stringContaining("/auth/oauth/exchange"),
    expect.objectContaining({ credentials: "include" }),
  );
  expect(
    fetchMock.mock.calls.filter(([input]) =>
      String(input).endsWith("/auth/oauth/exchange"),
    ),
  ).toHaveLength(1);
});

test("loads templates after login and displays them on the dashboard", async () => {
  window.history.replaceState({}, "", "/login");
  vi.stubGlobal("fetch", vi.fn((input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    if (url.endsWith("/auth/login")) {
      return response({
        success: true,
        data: {
          user: {
            id: "user-id",
            firstName: "Ada",
            lastName: "Lovelace",
            email: "ada@example.com",
            profileImage: null,
            emailVerified: true,
          },
          accessToken: "test-token",
        },
      });
    }
    if (url.endsWith("/resumes")) {
      return response({
        success: true,
        data: {
          resumes: [],
          pagination: { total: 0, page: 1, limit: 20, totalPages: 0 },
        },
      });
    }
    if (url.endsWith("/templates")) {
      return response({
        success: true,
        data: {
          templates: [
            {
              id: "template-id",
              name: "ATS Basic",
              slug: "ats",
              description: "An ATS-ready template",
              thumbnailUrl: null,
              configuration: {},
              isPremium: false,
            },
          ],
        },
      });
    }
    throw new Error(`Unexpected API request: ${url}`);
  }));

  render(<App />);

  fireEvent.change(await screen.findByLabelText("Email address"), {
    target: { value: "ada@example.com" },
  });
  fireEvent.change(screen.getByLabelText("Password"), {
    target: { value: "secure-password" },
  });
  fireEvent.click(screen.getByRole("button", { name: /sign in/i }));

  expect(
    await screen.findByRole("heading", {
      name: /choose a template that feels like you/i,
    }),
  ).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "ATS Basic" })).toBeInTheDocument();
  expect(globalThis.fetch).toHaveBeenCalledWith(
    expect.stringContaining("/templates"),
    expect.anything(),
  );
});

test("sends a newly registered user to login and ends the registration session", async () => {
  window.localStorage.clear();
  window.history.replaceState({}, "", "/registration");

  vi.stubGlobal("fetch", vi.fn((input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    if (url.endsWith("/auth/register")) {
      expect(JSON.parse(String(init?.body))).toEqual({
        name: "Ada Lovelace",
        email: "ada@example.com",
        password: "secure-password",
        confirmPassword: "secure-password",
      });
      return response({
        success: true,
        data: {
          user: {
            id: "user-id",
            firstName: "Ada",
            lastName: "Lovelace",
            email: "ada@example.com",
            profileImage: null,
            emailVerified: true,
          },
          accessToken: "registration-token",
        },
      });
    }
    if (url.endsWith("/auth/logout")) {
      return Promise.resolve({
        ok: true,
        status: 204,
        json: async () => undefined,
      } as Response);
    }
    throw new Error(`Unexpected API request: ${url}`);
  }));

  render(<App />);

  expect(await screen.findByLabelText("Full name")).toBeInTheDocument();
  expect(globalThis.fetch).not.toHaveBeenCalled();

  fireEvent.change(await screen.findByLabelText("Full name"), {
    target: { value: "Ada Lovelace" },
  });
  fireEvent.change(screen.getByLabelText("Email address"), {
    target: { value: "ada@example.com" },
  });
  fireEvent.change(screen.getByLabelText("Password"), {
    target: { value: "secure-password" },
  });
  fireEvent.change(screen.getByLabelText("Confirm password"), {
    target: { value: "secure-password" },
  });
  fireEvent.click(screen.getByRole("button", { name: /create account/i }));

  expect(
    await screen.findByRole("heading", { name: "Welcome back." }),
  ).toBeInTheDocument();
  expect(window.location.pathname).toBe("/login");
  expect(globalThis.fetch).not.toHaveBeenCalledWith(
    expect.stringContaining("/auth/refresh"),
    expect.anything(),
  );
  expect(globalThis.fetch).toHaveBeenCalledWith(
    expect.stringContaining("/auth/logout"),
    expect.anything(),
  );
});

test("opens a new resume in the editor when a template is selected", async () => {
  window.localStorage.clear();
  window.history.replaceState({}, "", "/dashboard");

  vi.stubGlobal("fetch", vi.fn((input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    if (url.endsWith("/auth/refresh")) {
      return response({ success: true, data: { accessToken: "test-token" } });
    }
    if (url.endsWith("/auth/me")) {
      return response({
        success: true,
        data: {
          user: {
            id: "user-id",
            firstName: "Ada",
            lastName: "Lovelace",
            email: "ada@example.com",
            profileImage: null,
            emailVerified: true,
          },
        },
      });
    }
    if (url.endsWith("/templates")) {
      return response({
        success: true,
        data: {
          templates: [
            {
              id: "template-id",
              name: "ATS Basic",
              slug: "ats",
              description: "An ATS-ready template",
              thumbnailUrl: null,
              configuration: {},
              isPremium: false,
            },
          ],
        },
      });
    }
    if (url.endsWith("/resumes") && init?.method === "POST") {
      expect(JSON.parse(String(init.body))).toEqual(
        expect.objectContaining({
          templateKey: "ats",
          content: expect.any(Object),
        }),
      );
      return response({
        success: true,
        data: {
          resume: {
            id: "new-resume-id",
            title: "Untitled resume",
            templateId: "template-id",
            version: 1,
            createdAt: "2025-01-01T00:00:00.000Z",
            updatedAt: "2025-01-01T00:00:00.000Z",
            content: {},
            template: { slug: "ats" },
          },
        },
      });
    }
    if (url.endsWith("/resumes")) {
      return response({
        success: true,
        data: {
          resumes: [],
          pagination: { total: 0, page: 1, limit: 20, totalPages: 0 },
        },
      });
    }
    if (url.endsWith("/resumes/new-resume-id")) {
      return response({
        success: true,
        data: {
          resume: {
            id: "new-resume-id",
            title: "Untitled resume",
            templateId: "template-id",
            version: 1,
            createdAt: "2025-01-01T00:00:00.000Z",
            updatedAt: "2025-01-01T00:00:00.000Z",
            content: {},
            template: { slug: "ats" },
          },
        },
      });
    }
    throw new Error(`Unexpected API request: ${url}`);
  }));

  render(
    <Provider store={store}>
      <App />
    </Provider>,
  );

  fireEvent.click(await screen.findByRole("button", { name: /ats basic/i }));
  fireEvent.click(
    await screen.findByRole("button", { name: /continue to editor/i }),
  );

  expect(
    await screen.findByRole("heading", { name: "Build your resume" }),
  ).toBeInTheDocument();
  expect(window.location.pathname).toBe("/own-your-resume/new-resume-id");
});

test("keeps the dashboard focused on templates and opens saved resumes from the resumes page", async () => {
  window.localStorage.clear();
  window.history.replaceState({}, "", "/dashboard");

  vi.stubGlobal("fetch", vi.fn((input: RequestInfo | URL) => {
    const url = String(input);
    if (url.endsWith("/auth/refresh")) {
      return response({ success: true, data: { accessToken: "test-token" } });
    }
    if (url.endsWith("/auth/me")) {
      return response({
        success: true,
        data: {
          user: {
            id: "user-id",
            firstName: "Ada",
            lastName: "Lovelace",
            email: "ada@example.com",
            profileImage: null,
            emailVerified: true,
          },
        },
      });
    }
    if (url.endsWith("/templates")) {
      return response({ success: true, data: { templates: [] } });
    }
    if (url.endsWith("/resumes?page=2&limit=20")) {
      return response({
        success: true,
        data: {
          resumes: [
            {
              id: "resume-id-2",
              title: "Grace's resume",
              templateId: "template-id",
              version: 1,
              createdAt: "2025-01-02T00:00:00.000Z",
              updatedAt: "2025-01-02T00:00:00.000Z",
              template: null,
            },
          ],
          pagination: { total: 2, page: 2, limit: 20, totalPages: 2 },
        },
      });
    }
    if (url.endsWith("/resumes")) {
      return response({
        success: true,
        data: {
          resumes: [
            {
              id: "resume-id",
              title: "Ada's resume",
              templateId: "template-id",
              version: 1,
              createdAt: "2025-01-01T00:00:00.000Z",
              updatedAt: "2025-01-01T00:00:00.000Z",
              template: null,
            },
          ],
          pagination: { total: 2, page: 1, limit: 20, totalPages: 2 },
        },
      });
    }
    if (url.endsWith("/resumes/resume-id")) {
      return response({
        success: true,
        data: {
          resume: {
            id: "resume-id",
            title: "Ada's resume",
            templateId: "template-id",
            version: 1,
            createdAt: "2025-01-01T00:00:00.000Z",
            updatedAt: "2025-01-01T00:00:00.000Z",
            content: {
              header: { name: "Ada Lovelace", professionalTitle: "", pitch: "" },
              contactDetails: { email: "", linkedin: "", mobileNo: "" },
              workExperience: [],
              education: [],
              skills: [],
              projects: [],
              achievements: [],
              languages: [],
            },
            template: null,
          },
        },
      });
    }
    throw new Error(`Unexpected API request: ${url}`);
  }));

  const { unmount } = render(
    <Provider store={store}>
      <App />
    </Provider>,
  );

  expect(
    await screen.findByRole("heading", {
      name: /choose a template that feels like you/i,
    }),
  ).toBeInTheDocument();
  expect(screen.queryByRole("button", { name: /ada's resume/i })).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Open account menu" }));
  fireEvent.click(screen.getByRole("button", { name: "My resumes" }));
  expect(
    await screen.findByRole("heading", { name: "All resumes" }),
  ).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /ada's resume/i }));

  expect(
    await screen.findByRole("heading", { name: "Build your resume" }),
  ).toBeInTheDocument();
  expect(window.location.pathname).toBe("/own-your-resume/resume-id");
  expect(globalThis.fetch).toHaveBeenCalledWith(
    expect.stringContaining("/resumes/resume-id"),
    expect.anything(),
  );

  unmount();
  window.localStorage.removeItem("active-resume-id");
  render(
    <Provider store={store}>
      <App />
    </Provider>,
  );
  expect(
    await screen.findByRole("heading", { name: "Build your resume" }),
  ).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Open account menu" }));
  fireEvent.click(screen.getByRole("button", { name: /ada lovelace/i }));
  expect(
    await screen.findByRole("heading", { name: "Profile details" }),
  ).toBeInTheDocument();
  expect(screen.getAllByText("ada@example.com").length).toBeGreaterThan(0);

  expect(screen.getByRole("button", { name: "Templates" })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Open account menu" }));
  expect(document.querySelector(".account-menu")).toHaveAttribute("open");
  fireEvent.pointerDown(screen.getByRole("button", { name: "Templates" }));
  expect(document.querySelector(".account-menu")).not.toHaveAttribute("open");

  fireEvent.click(screen.getByRole("button", { name: "Templates" }));
  expect(
    await screen.findByRole("heading", {
      name: /choose a template that feels like you/i,
    }),
  ).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Open account menu" }));
  fireEvent.click(screen.getByRole("button", { name: "My resumes" }));
  expect(
    await screen.findByRole("heading", { name: "All resumes" }),
  ).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /ada's resume/i })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /grace's resume/i })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Templates" }));
  expect(
    await screen.findByRole("heading", {
      name: /choose a template that feels like you/i,
    }),
  ).toBeInTheDocument();
});
