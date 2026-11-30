import { z } from "zod";

export const resumeFieldLimits = {
  header: {
    name: 200,
    professionalTitle: 200,
    pitch: 3000,
  },
  contact: {
    email: 254,
    linkedin: 500,
    mobileNo: 100,
  },
  workExperience: {
    organisation: 200,
    position: 200,
    city: 150,
    description: 5000,
    task: 2000,
  },
  education: {
    institute: 200,
    city: 150,
    studyProgram: 200,
    course: 2000,
    grade: 100,
  },
  projects: {
    name: 200,
    description: 2000,
  },
  achievements: {
    title: 200,
    organisationName: 200,
    description: 2000,
  },
  listItem: 100,
} as const;

const text = (maxLength: number) => z.string().max(maxLength);
const requiredText = (field: string, maxLength: number) =>
  z
    .string()
    .trim()
    .min(1, `${field} is required.`)
    .max(maxLength, `Use ${maxLength} characters or fewer.`);

export const resumeFieldSchemas = {
  name: requiredText("Name", resumeFieldLimits.header.name).pipe(
    z.string().min(3, "Name must be at least 3 characters."),
  ),
  contactEmail: requiredText("Email", resumeFieldLimits.contact.email).pipe(
    z.email("Enter a valid email address."),
  ),
  workOrganisation: requiredText(
    "Organisation",
    resumeFieldLimits.workExperience.organisation,
  ),
  workPosition: requiredText(
    "Title/Position",
    resumeFieldLimits.workExperience.position,
  ),
  educationInstitute: requiredText(
    "Institute/University",
    resumeFieldLimits.education.institute,
  ),
  educationProgram: requiredText(
    "Study Program",
    resumeFieldLimits.education.studyProgram,
  ),
  linkedIn: text(resumeFieldLimits.contact.linkedin).refine((value) => {
    if (!value) return true;
    try {
      const url = new URL(
        /^https?:\/\//i.test(value) ? value : `https://${value}`,
      );
      return ["http:", "https:"].includes(url.protocol) && url.hostname.includes(".");
    } catch {
      return false;
    }
  }, "Enter a valid LinkedIn URL."),
  phone: text(resumeFieldLimits.contact.mobileNo).refine(
    (value) => !value || /^\+?[0-9().\-\s]{3,30}$/.test(value),
    "Enter a valid phone number.",
  ),
};

export const validateResumeDateRange = (value: {
  startMonth: string;
  startYear: string;
  endMonth: string;
  endYear: string;
}): string => {
  const monthNumber = (month: string) => {
    const numericMonth = Number(month);
    if (Number.isInteger(numericMonth) && numericMonth >= 1 && numericMonth <= 12) {
      return numericMonth;
    }
    return ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"]
      .indexOf(month.trim().slice(0, 3).toLowerCase()) + 1;
  };
  if (value.startMonth && monthNumber(value.startMonth) < 1) {
    return "Enter a valid month.";
  }
  if (value.endMonth && value.endMonth.toLowerCase() !== "present" && monthNumber(value.endMonth) < 1) {
    return "Enter a valid month.";
  }
  if (
    (value.startYear && !/^\d{4}$/.test(value.startYear)) ||
    (value.endYear && !/^\d{4}$/.test(value.endYear))
  ) {
    return "Enter a valid four-digit year.";
  }

  const startYear = Number(value.startYear);
  const endYear = Number(value.endYear);
  if (
    !value.startYear ||
    !value.endYear ||
    !Number.isInteger(startYear) ||
    !Number.isInteger(endYear)
  ) {
    return "";
  }
  if (endYear < startYear) return "End date must be after the start date.";

  const startMonth = monthNumber(value.startMonth);
  const endMonth = monthNumber(value.endMonth);
  if (
    startYear === endYear &&
    startMonth > 0 &&
    endMonth > 0 &&
    endMonth < startMonth
  ) {
    return "End date must be after the start date.";
  }
  return "";
};
