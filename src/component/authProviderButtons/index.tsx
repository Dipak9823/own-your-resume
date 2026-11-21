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

  const startOAuth = (provider: Provider) => {
    const authApiUrl = process.env.REACT_APP_AUTH_API_URL;
    if (!authApiUrl) {
      setMessage(
        "Social sign-in is not connected yet. Configure REACT_APP_AUTH_API_URL to enable it.",
      );
      return;
    }

    try {
      const baseUrl = authApiUrl.endsWith("/") ? authApiUrl : `${authApiUrl}/`;
      const startUrl = new URL(`oauth/${provider}/start`, baseUrl);
      startUrl.searchParams.set("flow", flow);
      window.location.assign(startUrl.toString());
    } catch {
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
