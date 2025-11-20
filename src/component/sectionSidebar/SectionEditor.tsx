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
    <div
      style={{
        border: "1px solid #eee",
        padding: 16,
        borderRadius: 6,
        marginBottom: 12,
        background: "#fff",
      }}
    >
      <h3 style={{ marginTop: 0 }}>{title}</h3>
      {children}
    </div>
  );
}
