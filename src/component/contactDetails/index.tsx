import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope, faMobile } from "@fortawesome/free-solid-svg-icons";
import DivInput from "../../common/inputField/divInput";
import "./contactDetails.css";
import { useAppDispatch, useAppSelector } from "../../store/root";
import { setContactField } from "../../store/contactDetails/contactDetailsSlice";
import {
  resumeFieldLimits,
  resumeFieldSchemas,
} from "../../validation/resume";

export type ContactDetailsType = {
  email: string;
  linkedin: string;
  mobileNo: string;
};
const ContactDetails = ({
  editable = true,
  showLabels = false,
}: {
  editable?: boolean;
  showLabels?: boolean;
}) => {
  const dispatch = useAppDispatch();
  const contactDetailData = useAppSelector((state) => state.contactDetails);

  const contactDetailsChange = (field: string, value: string) => {
    dispatch(
      setContactField({
        field: field as keyof ContactDetailsType,
        value,
      }),
    );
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
        {showLabels && <span className="contact-field-label">Email</span>}
        <div className="div-input-wrapper">
          {editable ? (
            <DivInput
              onChange={(value) => contactDetailsChange("email", value)}
              value={contactDetailData.email}
              placeholder=""
              label="Enter Your Email"
              maxLength={resumeFieldLimits.contact.email}
              validationSchema={resumeFieldSchemas.contactEmail}
            />
          ) : (
            <span className="resume-contact-value">
              {contactDetailData.email}
            </span>
          )}
        </div>
      </div>
      <div className="contact-item">
        <FontAwesomeIcon icon={faLinkedin} title="linkedin" className="icon" />
        {showLabels && <span className="contact-field-label">LinkedIn</span>}
        <div className="div-input-wrapper">
          {editable ? (
            <DivInput
              onChange={(value) => contactDetailsChange("linkedin", value)}
              value={contactDetailData.linkedin}
              placeholder=""
              label="Enter your linked profile url"
              maxLength={resumeFieldLimits.contact.linkedin}
              validationSchema={resumeFieldSchemas.linkedIn}
            />
          ) : (
            <span className="resume-contact-value">
              {contactDetailData.linkedin}
            </span>
          )}
        </div>
      </div>
      <div className="contact-item">
        <FontAwesomeIcon icon={faMobile} title="mobile" className="icon" />
        {showLabels && <span className="contact-field-label">Phone</span>}
        <div className="div-input-wrapper">
          {editable ? (
            <DivInput
              onChange={(value) => contactDetailsChange("mobileNo", value)}
              value={contactDetailData.mobileNo}
              placeholder=""
              label="Enter Your Phone No."
              maxLength={resumeFieldLimits.contact.mobileNo}
              validationSchema={resumeFieldSchemas.phone}
            />
          ) : (
            <span className="resume-contact-value">
              {contactDetailData.mobileNo}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactDetails;
