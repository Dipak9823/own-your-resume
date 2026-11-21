import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ProjectDataType } from "../../component/projects";

type ProjectsState = ProjectDataType[];

const initialState: ProjectsState = [
  {
    name: "Customer Insights Dashboard",
    startEndDate: "2023",
    description: [
      "Designed a real-time analytics dashboard that helped teams identify product trends faster.",
      "Created a shared component library that reduced delivery time for new screens.",
    ],
  },
  {
    name: "Workflow Automation Portal",
    startEndDate: "2021 - 2023",
    description: [
      "Built an internal automation portal to streamline request intake, approvals, and reporting across departments.",
      "Reduced manual processing time by 42% through task routing and status tracking workflows.",
    ],
  },
  {
    name: "Client Retention Analytics",
    startEndDate: "2020 - 2021",
    description: [
      "Developed a customer health tracking dashboard that surfaced churn risk patterns and engagement signals.",
      "Improved executive decision-making with automated performance summaries and drill-down filters.",
    ],
  },
];

const projectsSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {
    setProjects(_, action: PayloadAction<ProjectDataType[]>) {
      return action.payload;
    },
    addProject(state) {
      state.push({ name: "", startEndDate: "", description: [""] });
    },
    removeProject(state, action: PayloadAction<number>) {
      state.splice(action.payload, 1);
    },
    updateProjectField(
      state,
      action: PayloadAction<{
        index: number;
        field: keyof ProjectDataType;
        value: any;
      }>,
    ) {
      const { index, field, value } = action.payload;
      state[index][field] = value;
    },
    addProjectDescription(state, action: PayloadAction<number>) {
      state[action.payload].description.push("");
    },
    updateProjectDescription(
      state,
      action: PayloadAction<{
        index: number;
        descIndex: number;
        value: string;
      }>,
    ) {
      const { index, descIndex, value } = action.payload;
      state[index].description[descIndex] = value;
    },
    removeProjectDescription(
      state,
      action: PayloadAction<{ index: number; descIndex: number }>,
    ) {
      const { index, descIndex } = action.payload;
      state[index].description.splice(descIndex, 1);
    },
    resetProjects() {
      return initialState;
    },
  },
});

export const {
  setProjects,
  addProject,
  removeProject,
  updateProjectField,
  addProjectDescription,
  updateProjectDescription,
  removeProjectDescription,
  resetProjects,
} = projectsSlice.actions;

export default projectsSlice.reducer;
