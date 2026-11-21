import React from "react";
import BrandMark from "../../common/brandMark";
import "./authPageFrame.css";

type AuthPageFrameProps = {
  mode: "login" | "register";
  children: React.ReactNode;
};

const AuthPageFrame: React.FC<AuthPageFrameProps> = ({ mode, children }) => {
  const isLogin = mode === "login";

  return (
    <div className={`auth-page auth-page-${mode}`}>
      <header className="auth-topbar">
        <a
          className="auth-brand"
          href="/dashboard"
          aria-label="Own Your Resume home"
        >
          <BrandMark />
          <span>OWN YOUR RESUME</span>
        </a>
        <a
          className="auth-mode-link"
          href={isLogin ? "/registration" : "/login"}
        >
          <span>
            {isLogin ? "New to the workspace?" : "Already have an account?"}
          </span>
          <strong>{isLogin ? "Create account" : "Sign in"}</strong>
        </a>
      </header>

      <main className="auth-layout">
        <aside className="auth-story">
          <div className="auth-story-kicker">
            <span>01</span>
            <span>YOUR RESUME WORKSPACE</span>
          </div>
          <div className="auth-story-copy">
            <h2>
              Your experience,
              <br />
              clearly told.
            </h2>
            <p>
              A calm place to shape your next move, one good detail at a time.
            </p>
          </div>
          <div className="auth-resume-sheet" aria-hidden="true">
            <div className="auth-sheet-heading">
              <span className="auth-sheet-avatar">AM</span>
              <span className="auth-sheet-person">
                <strong>Alex Morgan</strong>
                <small>Product designer</small>
              </span>
              <span className="auth-sheet-index">RESUME / 01</span>
            </div>
            <div className="auth-sheet-rule" />
            <div className="auth-sheet-columns">
              <div className="auth-sheet-section">
                <strong>EXPERIENCE</strong>
                <span>Senior Product Designer</span>
                <i />
                <i />
                <i />
                <span>Product Designer</span>
                <i />
                <i />
              </div>
              <div className="auth-sheet-section auth-sheet-skills">
                <strong>SKILLS</strong>
                <span>Research</span>
                <span>Prototyping</span>
                <span>Design systems</span>
              </div>
            </div>
          </div>
          <div className="auth-story-footer">
            <span>YOUR STORY, WELL TOLD</span>
            <span>OWN YOUR RESUME</span>
          </div>
        </aside>
        <section className="auth-main">{children}</section>
      </main>
      <footer className="auth-footer">
        <span>OWN YOUR RESUME</span>
        <span>Your work stays yours.</span>
      </footer>
    </div>
  );
};

export default AuthPageFrame;
