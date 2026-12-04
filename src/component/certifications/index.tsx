import React from "react";
import DivInput from "../../common/inputField/divInput";
import AddProjectButton from "../../common/addButton";
import DeleteProjectButton from "../../common/deleteButton";
import { Title } from "../../common/title";
import { useAppDispatch, useAppSelector } from "../../store/root";
import { addCertification, removeCertification, updateCertificationField } from "../../store/certifications/certificationsSlice";
import "./certifications.css";

export type CertificationsDataType = { id: string; name: string; issuer: string; issueDate: string; expiryDate: string; credentialUrl: string };
type Props = { editable?: boolean; startIndex?: number; endIndex?: number; showTitle?: boolean };

const Certifications: React.FC<Props> = ({ editable = false, startIndex = 0, endIndex, showTitle = true }) => {
  const dispatch = useAppDispatch();
  const certifications = useAppSelector((state) => state.certifications);
  const updateField = (index: number, field: keyof CertificationsDataType, value: string) => dispatch(updateCertificationField({ index, field, value }));

  return (
    <div className="certifications">
      {!editable && showTitle && <Title titleName="Certifications" />}
      {editable && <div className="add-button"><AddProjectButton label="Add Certification" handleAdd={() => dispatch(addCertification())} /></div>}
      <div className="certification-details">
        {certifications.slice(startIndex, endIndex).map((certification, visibleIndex) => {
          const index = startIndex + visibleIndex;
          return (
            <div className="certification-item" key={certification.id}>
              {editable && <div className="delete-button"><DeleteProjectButton handleDelete={() => { if (certifications.length > 1) dispatch(removeCertification(index)); }} /></div>}
              {editable ? (
                <DivInput placeholder="" label="Certification Name" value={certification.name} maxLength={200} onChange={(value) => updateField(index, "name", value)} fontSize="18px" fontWeight="bold" />
              ) : (
                <span className="certification-name">{certification.name || "Certification Name"}</span>
              )}
              <div className="certification-fields">
                {editable ? (
                  <>
                    <DivInput placeholder="" label="Issuing Organization" value={certification.issuer} maxLength={200} onChange={(value) => updateField(index, "issuer", value)} />
                    <DivInput placeholder="" label="Issue Date" value={certification.issueDate} maxLength={100} onChange={(value) => updateField(index, "issueDate", value)} />
                    <DivInput placeholder="" label="Expiry Date" value={certification.expiryDate} maxLength={100} onChange={(value) => updateField(index, "expiryDate", value)} />
                    <DivInput placeholder="" label="Credential URL" value={certification.credentialUrl} maxLength={1000} onChange={(value) => updateField(index, "credentialUrl", value)} />
                  </>
                ) : (
                  <>
                    {certification.issuer && <span className="certification-issuer">{certification.issuer}</span>}
                    {(certification.issueDate || certification.expiryDate) && <span className="certification-dates">{[certification.issueDate, certification.expiryDate ? `Expires ${certification.expiryDate}` : ""].filter(Boolean).join(" · ")}</span>}
                    {certification.credentialUrl && <a className="certification-link" href={certification.credentialUrl} target="_blank" rel="noreferrer">View credential</a>}
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Certifications;
