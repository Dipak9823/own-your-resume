import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { WorkExperienceDataType } from "../../component/workExperience";
import { createEntryId } from "../createEntryId";

type WorkExperienceState = WorkExperienceDataType[];

const initialState: WorkExperienceState = [];

const workSlice = createSlice({
  name: "workExperience",
  initialState,
  reducers: {
    setWorkExperience(_, action: PayloadAction<WorkExperienceDataType[]>) {
      return action.payload;
    },
    addWorkExperience(state) {
      state.push({
        id: createEntryId(),
        organisation: "",
        position: "",
        description: "",
        startMonth: "",
        startYear: "",
        endMonth: "",
        endYear: "",
        city: "",
        country: "",
        tasks: [],
      });
    },
    removeWorkExperience(state, action: PayloadAction<number>) {
      state.splice(action.payload, 1);
    },
    updateWorkField(
      state,
      action: PayloadAction<{
        index: number;
        field: keyof WorkExperienceDataType;
        value: any;
      }>,
    ) {
      const { index, field, value } = action.payload;
      state[index][field] = value;
    },
    addWorkTask(state, action: PayloadAction<number>) {
      state[action.payload].tasks.push("");
    },
    updateWorkTask(
      state,
      action: PayloadAction<{
        index: number;
        taskIndex: number;
        value: string;
      }>,
    ) {
      const { index, taskIndex, value } = action.payload;
      state[index].tasks[taskIndex] = value;
    },
    removeWorkTask(
      state,
      action: PayloadAction<{ index: number; taskIndex: number }>,
    ) {
      const { index, taskIndex } = action.payload;
      state[index].tasks.splice(taskIndex, 1);
    },
    resetWorkExperience() {
      return initialState;
    },
  },
});

export const {
  setWorkExperience,
  addWorkExperience,
  removeWorkExperience,
  updateWorkField,
  addWorkTask,
  updateWorkTask,
  removeWorkTask,
  resetWorkExperience,
} = workSlice.actions;

export default workSlice.reducer;
