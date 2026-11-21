import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type SkillsState = string[];

const initialState: SkillsState = [
  "React",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "CSS Architecture",
];

const skillsSlice = createSlice({
  name: "skills",
  initialState,
  reducers: {
    setSkills(_: SkillsState, action: PayloadAction<string[]>) {
      return action.payload;
    },
    addSkill(state, action: PayloadAction<string | undefined>) {
      state.push(action.payload ?? "");
    },
    updateSkill(
      state,
      action: PayloadAction<{ index: number; value: string }>,
    ) {
      const { index, value } = action.payload;
      if (state[index] !== undefined) state[index] = value;
    },
    removeSkill(state, action: PayloadAction<number>) {
      state.splice(action.payload, 1);
    },
    resetSkills() {
      return initialState;
    },
  },
});

export const { setSkills, addSkill, updateSkill, removeSkill, resetSkills } =
  skillsSlice.actions;
export default skillsSlice.reducer;
