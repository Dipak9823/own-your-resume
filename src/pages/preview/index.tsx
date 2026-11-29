import React, { useState } from "react";
import BrandMark from "../../common/brandMark";
import AccountMenu from "../../component/accountMenu";
import { User } from "../../api/client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload } from "@fortawesome/free-solid-svg-icons";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import AtsTemplate from "../../template/ats";
import ProfileFocusTemplate from "../../template/profileFocus";
import ModernTemplate from "../../template/modern";
import "./preview.css";

type PreviewProps = {
  selectedTemplate: string;
  onBack: () => void;
  onEdit: () => void;
  onExport: () => Promise<void>;
  user: User | null;
  onNavigate: (route: "/profile" | "/resumes") => void;
  onLogout: () => void;
};

const SelectedTemplate: React.FC<{ template: string }> = ({ template }) => {
  if (template === "sidebar") return <ProfileFocusTemplate />;
  if (template === "modern") return <ModernTemplate />;
  return <AtsTemplate />;
};

const Preview: React.FC<PreviewProps> = ({
  selectedTemplate,
  onBack,
  onEdit,
  onExport,
  user,
  onNavigate,
  onLogout,
}) => {
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadMessage, setDownloadMessage] = useState("");

  const handleDownload = async () => {
    if (isDownloading) return;

    const pages = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".resume-pages > .resume-page-shell > .resume-paper",
      ),
    );

    if (pages.length === 0) return;

    setIsDownloading(true);
    setDownloadMessage("");

    try {
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "pt",
        format: "a4",
      });

      for (let pageIndex = 0; pageIndex < pages.length; pageIndex += 1) {
        const page = pages[pageIndex];
        const canvas = await html2canvas(page, {
          backgroundColor: "#ffffff",
          scale: 2,
          useCORS: true,
        });
        const image = canvas.toDataURL("image/png");
        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();
        const scale = Math.min(
          pageWidth / canvas.width,
          pageHeight / canvas.height,
        );
        const imageWidth = canvas.width * scale;
        const imageHeight = canvas.height * scale;

        if (pageIndex > 0) pdf.addPage();
        pdf.addImage(
          image,
          "PNG",
          (pageWidth - imageWidth) / 2,
          (pageHeight - imageHeight) / 2,
          imageWidth,
          imageHeight,
        );
      }

      pdf.save("resume.pdf");
      await onExport();
      setDownloadMessage("PDF downloaded and saved to your export history.");
    } catch (error) {
      setDownloadMessage(
        error instanceof Error ? error.message : "Unable to complete PDF export.",
      );
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="preview-page">
      <header className="preview-toolbar">
        <div className="preview-toolbar-leading">
          <a
            className="brand-mark-link"
            href="/dashboard"
            aria-label="Resume studio home"
          >
            <BrandMark />
          </a>
          <button
            className="preview-back-button"
            type="button"
            onClick={onBack}
          >
            <span aria-hidden="true">←</span> Templates
          </button>
        </div>
        <div className="preview-title">
          <span>Resume preview</span>
          <strong>{selectedTemplate} template</strong>
        </div>
        <div className="preview-actions">
          <button
            className="preview-download-button"
            type="button"
            onClick={handleDownload}
            disabled={isDownloading}
          >
            <FontAwesomeIcon icon={faDownload} aria-hidden="true" />
            {isDownloading ? "Preparing PDF..." : "Download PDF"}
          </button>
          <button
            className="preview-edit-button"
            type="button"
            onClick={onEdit}
          >
            Edit resume
          </button>
          <AccountMenu user={user} onNavigate={onNavigate} onLogout={onLogout} />
        </div>
      </header>
      {downloadMessage && (
        <p className="preview-download-message" role="status">
          {downloadMessage}
        </p>
      )}
      <main className="preview-canvas">
        <SelectedTemplate template={selectedTemplate} />
      </main>
    </div>
  );
};

export default Preview;
