import { ResumeContent } from "../../api/client";

export function isLegacyDemoResume(content: ResumeContent) {
  return (
    content.header?.name.trim() === "Alex Morgan" &&
    content.contactDetails?.email.trim().toLowerCase() ===
      "alex.morgan@example.com" &&
    content.workExperience?.some(
      (entry) => entry.organisation.trim() === "Northstar Digital",
    )
  );
}
