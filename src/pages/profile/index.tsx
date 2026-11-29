import React from "react";
import BrandMark from "../../common/brandMark";
import { User } from "../../api/client";
import AccountMenu from "../../component/accountMenu";
import "./profile.css";

type ProfileProps = {
  user: User;
  onNavigate: (route: "/profile" | "/resumes") => void;
  onLogout: () => void;
  onBack: () => void;
};

export default function Profile({
  user,
  onNavigate,
  onLogout,
  onBack,
}: ProfileProps) {
  const name = [user.firstName, user.lastName].filter(Boolean).join(" ");

  return (
    <main className="profile-page">
      <header className="profile-page-header">
        <a className="profile-brand" href="/dashboard" aria-label="Resume studio home">
          <BrandMark />
          <span>resume studio</span>
        </a>
        <div className="profile-page-actions">
          <button className="profile-back" type="button" onClick={onBack}>
            Templates
          </button>
          <AccountMenu user={user} onNavigate={onNavigate} onLogout={onLogout} />
        </div>
      </header>
      <section className="profile-content">
        <p className="profile-eyebrow">Your account</p>
        <h1>Profile details</h1>
        <div className="profile-details-card">
          <div className="profile-detail-row">
            <span>Name</span>
            <strong>{name || "Not provided"}</strong>
          </div>
          <div className="profile-detail-row">
            <span>Email</span>
            <strong>{user.email}</strong>
          </div>
          <div className="profile-detail-row">
            <span>Email verification</span>
            <strong>{user.emailVerified ? "Verified" : "Not verified"}</strong>
          </div>
        </div>
      </section>
    </main>
  );
}
