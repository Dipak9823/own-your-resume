import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faGoogle,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import "./authProviderButtons.css";

type Provider = "google" | "linkedin" | "facebook";
type AuthFlow = "login" | "register";

type ProviderOption = {
  id: Provider;
  name: string;
  icon: typeof faGoogle;
};

const providers: ProviderOption[] = [
  { id: "google", name: "Google / Gmail", icon: faGoogle },
  { id: "linkedin", name: "LinkedIn", icon: faLinkedin },
  { id: "facebook", name: "Facebook", icon: faFacebook },
];

const AuthProviderButtons: React.FC<{ flow: AuthFlow }> = ({ flow }) => {
  const [message, setMessage] = useState("");

  React.useEffect(() => {
    const url = new URL(window.location.href);
    const error = url.searchParams.get("oauth_error");
    const messages: Record<string, string> = {
      account_not_found: "Provider sign-in could not create your account. Update and restart the backend, then try again.",
      email_conflict: "That email already belongs to an account. Sign in with that account first.",
      cancelled: "Sign-in was cancelled.",
      invalid_state: "The sign-in request expired. Please try again.",
      provider_unconfigured: "This provider is not configured on the backend yet.",
      provider: "The provider could not complete sign-in. Please try again.",
    };
    if (error) {
      setMessage(messages[error] ?? "Sign-in could not be completed. Please try again.");
      url.searchParams.delete("oauth_error");
      window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
    }
  }, []);

  const startOAuth = (provider: Provider) => {
    const apiUrl =
      import.meta.env.VITE_API_URL ?? "http://localhost:4000/api/v1";
    const authApiUrl =
      import.meta.env.VITE_AUTH_API_URL ?? `${apiUrl.replace(/\/$/, "")}/auth`;
    try {
      const baseUrl = authApiUrl.endsWith("/") ? authApiUrl : `${authApiUrl}/`;
      const startUrl = new URL(`oauth/${provider}/start`, baseUrl);
      startUrl.searchParams.set("flow", flow);
      console.info("[OAuth] Starting provider redirect", { provider, flow });
      window.location.assign(startUrl.toString());
    } catch (error) {
      console.error("[OAuth] Could not build provider redirect URL", {
        provider,
        error: error instanceof Error ? error.message : "Unknown error",
      });
      setMessage("The configured authentication service URL is invalid.");
    }
  };

  return (
    <div className="auth-provider-section">
      <div className="auth-divider">
        <span>OR CONTINUE WITH</span>
      </div>
      <div className="auth-provider-list">
        {providers.map((provider) => (
          <button
            className={`auth-provider-button auth-provider-${provider.id}`}
            key={provider.id}
            type="button"
            aria-label={`Continue with ${provider.name}`}
            onClick={() => startOAuth(provider.id)}
          >
            <FontAwesomeIcon icon={provider.icon} aria-hidden="true" />
            <span>{provider.name}</span>
          </button>
        ))}
      </div>
      {message && (
        <p className="auth-provider-message" role="status">
          {message}
        </p>
      )}
    </div>
  );
};

export default AuthProviderButtons;
