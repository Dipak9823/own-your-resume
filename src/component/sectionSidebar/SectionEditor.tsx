import React from "react";

export default function SectionEditor({
  title,
  open,
  children,
}: {
  title: string;
  open: boolean;
  children: React.ReactNode;
}) {
  if (!open) return null;

  return (
    <div className="section-form-panel">
      {title && <h3>{title}</h3>}
      {children}
    </div>
  );
}
