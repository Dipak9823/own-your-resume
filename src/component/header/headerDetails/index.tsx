import React, { useState } from "react";
import DivInput from "../../../common/inputField/divInput";
import "./headerDetails.css";
import { TitleKey } from "../../../common/title";

export type HeaderType = {
  name: string,
  professionalTitle: string,
  pitch: string,
}

const HeaderDetails = () => {
  const [headerData, setHeaderData] = useState<HeaderType>({
    name: "",
    professionalTitle: "",
    pitch: "",
  });

  const handleHeaderChange = (field: string, value: string) => {
    setHeaderData({
      ...headerData,
      [field]: value,
    });
  };
  return (
    <div className="header">
      <div className="name">
      <TitleKey titleKey="Name: "/>
        <DivInput
          onChange={(value) => handleHeaderChange("name", value)}
          placeholder="Enter Your Name"
          value={headerData.name}
          fontSize="16px"
        />
      </div>
      <div className="professional-title">
        <TitleKey titleKey="Professional: "/>
        <DivInput
          onChange={(value) => handleHeaderChange("professionalTitle", value)}
          value={headerData.professionalTitle}
          placeholder="Professional Title"
          fontWeight="lighter"
          // fontSize="14px"
        />
      </div>
      <div className="pitch">
      <TitleKey titleKey="Summary: "/>
        <DivInput
          onChange={(value) => handleHeaderChange("pitch", value)}
          value={headerData.pitch}
          placeholder="Short and Engadging pitch about yourself"
        />
      </div>
    </div>
  );
};

export default HeaderDetails;
