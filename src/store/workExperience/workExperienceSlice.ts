import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { WorkExperienceDataType } from "../../component/workExperience";

type WorkExperienceState = WorkExperienceDataType[];

const initialState: WorkExperienceState = [
  {
    organisation: "Northstar Labs",
    position: "Senior Frontend Engineer",
    description: "Led the frontend platform for a growing B2B product suite.",
    startMonth: "March",
    startYear: "2022",
    endMonth: "Present",
    endYear: "",
    city: "San Francisco, CA",
    country: "USA",
    tasks: [
      "Built reusable React and TypeScript systems used across four products.",
      "Improved application performance by 38% through focused profiling and code splitting.",
    ],
  },
  {
    organisation: "Apex Digital",
    position: "Frontend Developer",
    description:
      "Delivered polished customer-facing experiences for SaaS and fintech products.",
    startMonth: "June",
    startYear: "2019",
    endMonth: "February",
    endYear: "2022",
    city: "Austin, TX",
    country: "USA",
    tasks: [
      "Collaborated with product and design teams to ship responsive UI features for enterprise dashboards.",
      "Introduced component-driven patterns that reduced UI regression issues and accelerated releases.",
    ],
  },
  {
    organisation: "BrightPath Studio",
    position: "UI Developer",
    description:
      "Created digital experiences for startups and marketing teams across multiple industries.",
    startMonth: "January",
    startYear: "2017",
    endMonth: "May",
    endYear: "2019",
    city: "Seattle, WA",
    country: "USA",
    tasks: [
      "Developed landing pages, conversion flows, and internal tools using modern JavaScript frameworks.",
      "Worked closely with stakeholders to turn design concepts into production-ready interfaces.",
    ],
  },
];

const workSlice = createSlice({
  name: "workExperience",
  initialState,
  reducers: {
    setWorkExperience(_, action: PayloadAction<WorkExperienceDataType[]>) {
      return action.payload;
    },
    addWorkExperience(state) {
      state.push({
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
