import { ResumeContent } from "../api/client";
import { createEntryId } from "../store/createEntryId";

export function createDemoResumeContent(): ResumeContent {
  return {
    header: {
      name: "Alex Morgan",
      professionalTitle: "Senior Product Designer",
      pitch:
        "Product designer with 8+ years of experience turning complex problems into clear, accessible digital experiences. I lead thoughtful teams and build products customers love.",
    },
    contactDetails: {
      email: "alex.morgan@example.com",
      linkedin: "https://www.linkedin.com/in/alex-morgan-design",
      mobileNo: "+1 415 555 0142",
    },
    workExperience: [
      {
        id: createEntryId(),
        organisation: "Northstar Digital",
        position: "Senior Product Designer",
        description:
          "Lead product design for a collaborative SaaS platform used by growing teams.",
        startMonth: "Jan",
        startYear: "2022",
        endMonth: "Present",
        endYear: "",
        city: "San Francisco, CA",
        country: "United States",
        tasks: [
          "Defined the product vision and design roadmap for a collaborative SaaS platform.",
          "Led redesign of onboarding, increasing activation by 24%.",
          "Partnered with engineering and research to ship accessible workflows for 50,000+ users.",
        ],
      },
    ],
    education: [
      {
        id: createEntryId(),
        studyProgram: "Bachelor of Science in Human Centered Design",
        institute: "University of Washington",
        startMonth: "Sep",
        startYear: "2014",
        endMonth: "Jun",
        endYear: "2018",
        city: "Seattle, WA",
        course: "Interaction Design, User Research, Visual Communication",
        grade: "3.8 / 4.0",
      },
    ],
    skills: [
      "Product strategy",
      "UX research",
      "Figma",
      "Design systems",
      "Prototyping",
      "Accessibility",
    ],
    projects: [
      {
        id: createEntryId(),
        name: "Design System Launch",
        startMonth: "Mar",
        startYear: "2023",
        endMonth: "Present",
        endYear: "",
        description: [
          "Created a reusable design system adopted across four product teams, reducing UI delivery time by 35%.",
        ],
      },
    ],
    achievements: [
      {
        id: createEntryId(),
        title: "Outstanding Design Leadership Award",
        organisationName: "Northstar Digital, 2024",
      },
    ],
    languages: [
      "English — Native",
      "Spanish — Professional",
      "French — Conversational",
    ],
    certifications: [
      {
        id: createEntryId(),
        name: "Certified Accessibility Professional",
        issuer: "International Association of Accessibility Professionals",
        issueDate: "May 2024",
        expiryDate: "May 2027",
        credentialUrl: "https://example.com/credentials/alex-morgan",
      },
    ],
  };
}
