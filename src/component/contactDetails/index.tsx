import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope, faMobile } from "@fortawesome/free-solid-svg-icons";
import DivInput from "../../common/inputField/divInput";
import "./contactDetails.css";

export type ContactDetailsType = {
  email: string;
  linkedin: string;
  mobileNo: string;
};
const ContactDetails = () => {
  const [contactDetailData, setContactDetailData] = useState<ContactDetailsType>({
    email: "",
    linkedin: "",
    mobileNo: "",
  });

  const contactDetailsChange = (field: string, value: string) => {
    setContactDetailData({
      ...contactDetailData,
      [field]: value,
    });
  };

  return (
    <div className="contact-details">
      <div className="contact-item">
        <FontAwesomeIcon
          icon={faEnvelope}
          color="#D44638"
          title="Email"
          className="icon"
        />
        <div className="div-input-wrapper">
          <DivInput
            onChange={(value) => contactDetailsChange("email", value)}
            value={contactDetailData.email}
            placeholder="Enter Your Email"
          />
        </div>
      </div>
      <div className="contact-item">
        <FontAwesomeIcon icon={faLinkedin} title="linkedin" className="icon" />
        <div className="div-input-wrapper">
          <DivInput
            onChange={(value) => contactDetailsChange("", value)}
            value={contactDetailData.linkedin}
            placeholder="Enter your linked profile url"
          />
        </div>
      </div>
      <div className="contact-item">
        <FontAwesomeIcon icon={faMobile} title="mobile" className="icon" />
        <div className="div-input-wrapper">
          <DivInput
            onChange={(value) => contactDetailsChange("phoneNo", value)}
            value={contactDetailData.mobileNo}
            placeholder="Enter Your Phone No."
          />
        </div>
      </div>
    </div>
  );
};

export default ContactDetails;
