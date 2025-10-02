import React, { useState } from "react";
import DivInput from "../../../common/inputField/divInput";
import './headerDetails.css'

const HeaderDetails = () => {
  const [headerData, setHeaderData] = useState({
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
        <DivInput
          onChange={(value) => handleHeaderChange("name", value)}
          placeholder="Enter Your Name"
          value={headerData.name}
          fontWeight="bold"
          fontSize="30px"
        />
      </div>
      <div className="professional-title">
        <DivInput
          onChange={(value) => handleHeaderChange("professionalTitle", value)}
          value={headerData.professionalTitle}
          placeholder="Professional Title"
          fontWeight="lighter"
          fontSize="14px"
        />
      </div>
      <div className="pitch">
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
