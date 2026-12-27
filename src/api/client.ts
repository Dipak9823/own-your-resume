const configuredApiBaseUrl =
  import.meta.env.VITE_API_BASE_URL ??
  import.meta.env.VITE_API_URL;
export const API_BASE_URL = (
  configuredApiBaseUrl ??
  (import.meta.env.DEV ? "http://localhost:4000/api/v1" : "")
).replace(/\/+$/, "");

export type User = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  profileImage: string | null;
  emailVerified: boolean;
};

export type Template = {
  id: string;
  name: string;
  slug: string;
  description: string;
  thumbnailUrl: string | null;
  configuration: Record<string, unknown>;
  isPremium: boolean;
};

export type ResumeContent = {
  header: {
    name: string;
    professionalTitle: string;
    pitch: string;
  };
  contactDetails: {
    email: string;
    linkedin: string;
    mobileNo: string;
  };
  workExperience: Array<{
    id: string;
    organisation: string;
    position: string;
    description: string;
    startMonth: string;
    startYear: string;
    endMonth: string;
    endYear: string;
    city: string;
    country: string;
    tasks: string[];
  }>;
  education: Array<{
    id: string;
    studyProgram: string;
    institute: string;
    startMonth: string;
    startYear: string;
    endMonth: string;
    endYear: string;
    city: string;
    course: string;
    grade: string;
  }>;
  skills: string[];
  projects: Array<{
    id: string;
    name: string;
    startMonth: string;
    startYear: string;
    endMonth: string;
    endYear: string;
    description: string[];
  } | {
    id: string;
    name: string;
    startEndDate: string;
    description: string[];
  }>;
  achievements: Array<{
    id: string;
    title: string;
    organisationName: string;
  }>;
  languages: string[];
  certifications: Array<{
    id: string;
    name: string;
    issuer: string;
    issueDate: string;
    expiryDate: string;
    credentialUrl: string;
  }>;
  [section: string]: unknown;
};

export type ResumeSummary = {
  id: string;
  title: string;
  templateId: string | null;
  version: number;
  createdAt: string;
  updatedAt: string;
  template?: Pick<Template, "id" | "name" | "thumbnailUrl"> | null;
};

export type Resume = ResumeSummary & {
  content: ResumeContent;
  template?:
    | Pick<Template, "id" | "name" | "slug" | "thumbnailUrl" | "configuration">
    | null;
};

export type ResumeVersion = {
  id: string;
  versionNumber: number;
  createdAt: string;
  snapshot?: {
    title: string;
    templateId: string | null;
    content: ResumeContent;
    version: number;
  };
};

export type ResumeExport = {
  id: string;
  resumeId: string;
  fileUrl: string | null;
  fileFormat: string;
  status: string;
  createdAt: string;
};

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly code = "API_ERROR",
    public readonly fieldErrors: Array<{
      field: string;
      message: string;
      code: string;
    }> = [],
  ) {
    super(message);
    this.name = "ApiError";
  }
}

let accessToken: string | null = null;
let refreshRequest: Promise<boolean> | null = null;
let oauthExchangeRequest: { code: string; promise: Promise<User> } | null = null;

function setAccessToken(token: string | null) {
  accessToken = token;
}

async function decodeResponse<T>(response: Response): Promise<T> {
  if (response.status === 204) return undefined as T;
  const body = (await response.json().catch(() => null)) as
    | {
        message?: string;
        code?: string;
        data?: T;
        errors?: Array<{ field?: string; path?: string; message?: string; code?: string }>;
      }
    | null;
  if (!response.ok) {
    throw new ApiError(
      body?.message ?? `Request failed with status ${response.status}`,
      response.status,
      body?.code,
      (body?.errors ?? []).flatMap((error) => {
        const field = error.field ?? error.path;
        return field
          ? [{ field, message: error.message ?? "Invalid value", code: error.code ?? "INVALID_VALUE" }]
          : [];
      }),
    );
  }
  if (!body || !("data" in body)) {
    throw new ApiError("The server returned an invalid response", response.status);
  }
  return body.data as T;
}

async function refreshAccessToken(): Promise<boolean> {
  if (!refreshRequest) {
    refreshRequest = fetch(`${API_BASE_URL}/auth/refresh`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
    })
      .then(async (response) => {
        const data = await decodeResponse<{ accessToken: string }>(response);
        setAccessToken(data.accessToken);
        return true;
      })
      .catch((error: unknown) => {
        setAccessToken(null);
        if (error instanceof ApiError && error.status === 401) return false;
        throw error;
      })
      .finally(() => {
        refreshRequest = null;
      });
  }
  return refreshRequest;
}

async function request<T>(
  path: string,
  init: RequestInit = {},
  retry = true,
): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  if (accessToken) headers.set("Authorization", `Bearer ${accessToken}`);

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers,
    credentials: "include",
  });

  if (response.status === 401 && retry && !path.startsWith("/auth/")) {
    if (await refreshAccessToken()) return request<T>(path, init, false);
    setAccessToken(null);
  }
  return decodeResponse<T>(response);
}

function jsonBody(value: unknown) {
  return JSON.stringify(value);
}

export const api = {
  async restoreSession() {
    if (!(await refreshAccessToken())) return null;
    const data = await request<{ user: User }>("/auth/me");
    return data.user;
  },

  async register(input: {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
  }) {
    const data = await request<{ user: User; accessToken: string }>(
      "/auth/register",
      { method: "POST", body: jsonBody(input) },
    );
    setAccessToken(data.accessToken);
    return data.user;
  },

  async login(email: string, password: string) {
    const data = await request<{ user: User; accessToken: string }>(
      "/auth/login",
      { method: "POST", body: jsonBody({ email, password }) },
    );
    setAccessToken(data.accessToken);
    return data.user;
  },

  async exchangeOAuthCode(code: string) {
    if (oauthExchangeRequest?.code === code) {
      console.info("[OAuth] Reusing in-flight code exchange");
      return oauthExchangeRequest.promise;
    }

    console.info("[OAuth] Sending code exchange request");
    const promise = request<{ user: User; accessToken: string }>(
      "/auth/oauth/exchange",
      { method: "POST", body: jsonBody({ code }) },
    )
      .then((data) => {
        setAccessToken(data.accessToken);
        return data.user;
      })
      .catch((error: unknown) => {
        console.error("[OAuth] Code exchange request failed", {
          error: error instanceof ApiError
            ? {
                status: error.status,
                code: error.code,
                message: error.message,
              }
            : error instanceof Error
              ? error.message
              : "Unknown error",
        });
        if (oauthExchangeRequest?.code === code) {
          oauthExchangeRequest = null;
        }
        throw error;
      });
    oauthExchangeRequest = { code, promise };
    return promise;
  },

  async logout() {
    try {
      await request<void>("/auth/logout", {
        method: "POST",
        body: jsonBody({}),
      });
    } finally {
      setAccessToken(null);
    }
  },

  async logoutAll() {
    await request<void>("/auth/logout-all", {
      method: "POST",
      body: jsonBody({}),
    });
    setAccessToken(null);
  },

  health: async () => {
    const rootUrl = API_BASE_URL.replace(/\/api\/v1\/?$/, "");
    const response = await fetch(`${rootUrl}/health`, {
      credentials: "include",
    });
    return decodeResponse<{ status: string }>(response);
  },
  getCurrentUser: async () =>
    (await request<{ user: User }>("/users/me")).user,
  updateCurrentUser: async (input: {
    firstName?: string;
    lastName?: string;
    profileImage?: string | null;
  }) =>
    (
      await request<{ user: User }>("/users/me", {
        method: "PATCH",
        body: jsonBody(input),
      })
    ).user,
  changePassword: (currentPassword: string, newPassword: string) =>
    request("/users/me/password", {
      method: "PATCH",
      body: jsonBody({ currentPassword, newPassword }),
    }),
  deleteCurrentUser: () =>
    request("/users/me", { method: "DELETE" }),

  listTemplates: async () =>
    (await request<{ templates: Template[] }>("/templates")).templates,
  getTemplate: async (identifier: string) =>
    (await request<{ template: Template }>(`/templates/${identifier}`)).template,
  getTemplatePreview: (templateId: string) =>
    request<Pick<Template, "id" | "name" | "thumbnailUrl" | "configuration">>(
      `/templates/${templateId}/preview`,
    ),

  listResumes: async (query = "") => {
    const results = await request<{
      resumes: ResumeSummary[];
      pagination: { total: number; page: number; limit: number; totalPages: number };
    }>(`/resumes${query}`);
    return results;
  },
  createResume: async (input: {
    title?: string;
    templateKey?: string;
    content?: ResumeContent;
  }) =>
    (await request<{ resume: Resume }>("/resumes", {
      method: "POST",
      body: jsonBody(input),
    })).resume,
  getResume: async (resumeId: string) =>
    (await request<{ resume: Resume }>(`/resumes/${resumeId}`)).resume,
  updateResume: async (
    resumeId: string,
    input: { title?: string; templateId?: string | null; expectedVersion?: number },
  ) =>
    (await request<{ resume: Resume }>(`/resumes/${resumeId}`, {
      method: "PATCH",
      body: jsonBody(input),
    })).resume,
  deleteResume: (resumeId: string) =>
    request(`/resumes/${resumeId}`, { method: "DELETE" }),
  duplicateResume: async (resumeId: string, title?: string) =>
    (
      await request<{ resume: Resume }>(`/resumes/${resumeId}/duplicate`, {
        method: "POST",
        body: jsonBody(title ? { title } : {}),
      })
    ).resume,
  getResumeContent: async (resumeId: string) =>
    request<{ content: ResumeContent; version: number }>(
      `/resumes/${resumeId}/content`,
    ),
  replaceResumeContent: async (
    resumeId: string,
    content: ResumeContent,
    expectedVersion: number,
  ) =>
    request<{ content: ResumeContent; version: number }>(
      `/resumes/${resumeId}/content`,
      {
        method: "PUT",
        body: jsonBody({ content, expectedVersion }),
      },
    ),
  patchResumeSection: async (
    resumeId: string,
    section: string,
    data: unknown,
    expectedVersion: number,
  ) =>
    request<{ content: ResumeContent; version: number }>(
      `/resumes/${resumeId}/content`,
      {
        method: "PATCH",
        body: jsonBody({ section, data, expectedVersion }),
      },
    ),
  listResumeVersions: async (resumeId: string) =>
    (
      await request<{ versions: ResumeVersion[] }>(
        `/resumes/${resumeId}/versions`,
      )
    ).versions,
  createResumeVersion: async (resumeId: string) =>
    (
      await request<{ version: ResumeVersion }>(`/resumes/${resumeId}/versions`, {
        method: "POST",
        body: jsonBody({}),
      })
    ).version,
  getResumeVersion: async (resumeId: string, versionId: string) =>
    (
      await request<{ version: ResumeVersion }>(
        `/resumes/${resumeId}/versions/${versionId}`,
      )
    ).version,
  restoreResumeVersion: async (resumeId: string, versionId: string) =>
    (
      await request<{ resume: Resume }>(
        `/resumes/${resumeId}/versions/${versionId}/restore`,
        { method: "POST", body: jsonBody({}) },
      )
    ).resume,

  createResumeExport: async (resumeId: string) =>
    (
      await request<{ export: ResumeExport }>(`/resumes/${resumeId}/export`, {
        method: "POST",
        body: jsonBody({}),
      })
    ).export,
  listResumeExports: async (resumeId: string) =>
    (
      await request<{ exports: ResumeExport[] }>(`/resumes/${resumeId}/exports`)
    ).exports,
  getResumeExport: async (exportId: string) =>
    (await request<{ export: ResumeExport }>(`/exports/${exportId}`)).export,
};
