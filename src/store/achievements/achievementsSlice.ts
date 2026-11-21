import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AchievementsDataType } from "../../component/achievements";

type AchievementsState = AchievementsDataType[];

const initialState: AchievementsState = [
  {
    title: "Engineering Excellence Award",
    organisationName: "Northstar Labs, 2024",
  },
];

const achievementsSlice = createSlice({
  name: "achievements",
  initialState,
  reducers: {
    setAchievements(_, action: PayloadAction<AchievementsDataType[]>) {
      return action.payload;
    },
    addAchievement(state) {
      state.push({ title: "", organisationName: "" });
    },
    removeAchievement(state, action: PayloadAction<number>) {
      state.splice(action.payload, 1);
    },
    updateAchievementField(
      state,
      action: PayloadAction<{
        index: number;
        field: keyof AchievementsDataType;
        value: string;
      }>,
    ) {
      const { index, field, value } = action.payload;
      state[index][field] = value;
    },
    resetAchievements() {
      return initialState;
    },
  },
});

export const {
  setAchievements,
  addAchievement,
  removeAchievement,
  updateAchievementField,
  resetAchievements,
} = achievementsSlice.actions;

export default achievementsSlice.reducer;
