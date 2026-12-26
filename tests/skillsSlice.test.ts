import { describe, expect, it } from "vitest";
import reducer, {
  addSkill,
  removeSkill,
  resetSkills,
  setSkills,
  updateSkill,
} from "../src/store/skills/skillsSlice";

describe("skills state", () => {
  it("adds, edits, and removes a skill", () => {
    let state = reducer(undefined, addSkill("TypeScript"));
    state = reducer(state, addSkill("React"));
    state = reducer(state, updateSkill({ index: 0, value: "TypeScript and Node.js" }));
    state = reducer(state, removeSkill(1));

    expect(state).toEqual(["TypeScript and Node.js"]);
  });

  it("replaces the list and resets it to empty", () => {
    const state = reducer(["Old skill"], setSkills(["Research", "Writing"]));
    expect(state).toEqual(["Research", "Writing"]);
    expect(reducer(state, resetSkills())).toEqual([]);
  });

  it("ignores edits for an index that does not exist", () => {
    expect(reducer(["React"], updateSkill({ index: 4, value: "Vue" }))).toEqual(["React"]);
  });
});
