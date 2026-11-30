import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ProjectDataType } from "../../component/projects";
import { createEntryId } from "../createEntryId";

type ProjectsState = ProjectDataType[];

const initialState: ProjectsState = [];

const projectsSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {
    setProjects(_, action: PayloadAction<ProjectDataType[]>) {
      return action.payload;
    },
    addProject(state) {
      state.push({
        id: createEntryId(),
        name: "",
        startMonth: "",
        startYear: "",
        endMonth: "",
        endYear: "",
        description: [""],
      });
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
