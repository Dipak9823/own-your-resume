import React from "react";
import { User } from "../../api/client";
import "./accountMenu.css";

type AccountMenuProps = {
  user: User | null;
  onNavigate: (route: "/profile" | "/resumes") => void;
  onLogout: () => void;
};

export default function AccountMenu({
  user,
  onNavigate,
  onLogout,
}: AccountMenuProps) {
  const menuRef = React.useRef<HTMLDetailsElement>(null);

  React.useEffect(() => {
    const closeOnOutsideClick = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        menuRef.current &&
        !menuRef.current.contains(event.target)
      ) {
        menuRef.current.open = false;
      }
    };

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menuRef.current?.open) {
        menuRef.current.open = false;
      }
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  if (!user) return null;

  const name = [user.firstName, user.lastName].filter(Boolean).join(" ");
  const initials = [user.firstName, user.lastName]
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();

  return (
    <details className="account-menu" ref={menuRef}>
      <summary
        className="account-menu-trigger"
        role="button"
        aria-label="Open account menu"
      >
        {user.profileImage ? (
          <img src={user.profileImage} alt="" className="account-menu-avatar" />
        ) : (
          <span className="account-menu-avatar account-menu-initials" aria-hidden="true">
            {initials || user.email.charAt(0).toUpperCase()}
          </span>
        )}
        <span className="account-menu-trigger-name">{name || user.email}</span>
        <span className="account-menu-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div className="account-menu-panel">
        <button
          className="account-menu-user"
          type="button"
          onClick={() => onNavigate("/profile")}
        >
          <strong>{name || user.email}</strong>
          {name && <span>{user.email}</span>}
        </button>
        <div className="account-menu-divider" />
        <button type="button" onClick={() => onNavigate("/resumes")}>
          My resumes
        </button>
        <div className="account-menu-divider" />
        <button className="account-menu-logout" type="button" onClick={onLogout}>
          Log out
        </button>
      </div>
    </details>
  );
}
