import { describe, expect, it } from "vitest";
import { ResumeContent } from "../../api/client";
import { isLegacyDemoResume } from "./legacyDemoContent";

const demoResume = {
  header: {
    name: "Alex Morgan",
    professionalTitle: "Senior Product Designer",
    pitch: "Demo pitch",
  },
  contactDetails: {
    email: "alex.morgan@example.com",
    linkedin: "https://www.linkedin.com/in/alex-morgan-design",
    mobileNo: "+1 415 555 0142",
  },
  workExperience: [{ organisation: "Northstar Digital" }],
} as ResumeContent;

describe("isLegacyDemoResume", () => {
  it("recognizes the previously seeded development resume", () => {
    expect(isLegacyDemoResume(demoResume)).toBe(true);
  });

  it("does not match a resume without the seeded identity markers", () => {
    expect(
      isLegacyDemoResume({
        ...demoResume,
        header: { ...demoResume.header, name: "A real user" },
      }),
    ).toBe(false);
  });
});
