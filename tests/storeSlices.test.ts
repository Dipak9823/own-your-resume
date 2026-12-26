import { describe, expect, it } from "vitest";
import header, { setHeaderField } from "../src/store/header/headerSlice";
import contact, { setContactField } from "../src/store/contactDetails/contactDetailsSlice";
import education, { addEducation, updateEducationField, removeEducation } from "../src/store/education/educationSlice";
import work, { addWorkExperience, addWorkTask, updateWorkTask, removeWorkTask } from "../src/store/workExperience/workExperienceSlice";
import projects, { addProject, addProjectDescription, updateProjectDescription, removeProjectDescription } from "../src/store/project/projectSlice";
import achievements, { addAchievement, updateAchievementField, removeAchievement } from "../src/store/achievements/achievementsSlice";
import certifications, { addCertification, updateCertificationField, removeCertification } from "../src/store/certifications/certificationsSlice";
import languages, { addLanguage, updateLanguage, removeLanguage } from "../src/store/language/languageSlice";

describe("resume editor state slices", () => {
  it("updates header and contact fields", () => {
    expect(header(undefined, setHeaderField({ field: "name", value: "Ada" })).name).toBe("Ada");
    expect(contact(undefined, setContactField({ field: "email", value: "ada@example.com" })).email)
      .toBe("ada@example.com");
  });

  it("creates, edits, and removes education entries", () => {
    let state = education(undefined, addEducation());
    expect(state).toHaveLength(1);
    state = education(state, updateEducationField({ index: 0, field: "institute", value: "Cambridge" }));
    expect(state[0].institute).toBe("Cambridge");
    expect(education(state, removeEducation(0))).toEqual([]);
  });

  it("manages work experience tasks", () => {
    let state = work(undefined, addWorkExperience());
    state = work(state, addWorkTask(0));
    state = work(state, updateWorkTask({ index: 0, taskIndex: 0, value: "Built a product" }));
    expect(state[0].tasks).toEqual(["Built a product"]);
    expect(work(state, removeWorkTask({ index: 0, taskIndex: 0 }))[0].tasks).toEqual([]);
  });

  it("manages project descriptions", () => {
    let state = projects(undefined, addProject());
    state = projects(state, addProjectDescription(0));
    state = projects(state, updateProjectDescription({ index: 0, descIndex: 1, value: "Shipped an app" }));
    expect(state[0].description).toEqual(["", "Shipped an app"]);
    expect(projects(state, removeProjectDescription({ index: 0, descIndex: 0 }))[0].description)
      .toEqual(["Shipped an app"]);
  });

  it("manages achievements, certifications, and languages", () => {
    let achievementState = achievements(undefined, addAchievement());
    achievementState = achievements(achievementState, updateAchievementField({ index: 0, field: "title", value: "Award" }));
    expect(achievements(achievementState, removeAchievement(0))).toEqual([]);

    let certificationState = certifications(undefined, addCertification());
    certificationState = certifications(certificationState, updateCertificationField({ index: 0, field: "name", value: "AWS" }));
    expect(certifications(certificationState, removeCertification(0))).toEqual([]);

    let languageState = languages(undefined, addLanguage("English"));
    languageState = languages(languageState, updateLanguage({ index: 0, value: "French" }));
    expect(languages(languageState, removeLanguage(0))).toEqual([]);
  });
});
