import React from "react";
import "./title.css";

export const Title = ({ titleName }: { titleName: string }) => {
  return <div className="title">{titleName}</div>;
};

export const TitleKey = ({
  titleKey,
  fontSize = "16px",
}: {
  titleKey: string;
  fontSize?: string;
}) => {
  return (
    <div
      className="titleKey"
      style={{ ["--title-font-size" as any]: fontSize }}
    >
      {titleKey}
    </div>
  );
};
