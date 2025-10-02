import React from "react";
import './title.css'

const Title = ({ titleName }: { titleName: string }) => {
  return (
    <div className="title">{titleName}</div>
  );
};

export default Title;
