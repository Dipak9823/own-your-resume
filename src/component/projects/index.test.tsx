import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import Projects from ".";
import { store } from "../../store";
import { setProjects } from "../../store/project/projectSlice";

test("uses the shared date range field and preserves project year input while typing", () => {
  store.dispatch(
    setProjects([
      {
        id: "project-1",
        name: "",
        startMonth: "",
        startYear: "",
        endMonth: "",
        endYear: "",
        description: [""],
      },
    ]),
  );

  render(
    <Provider store={store}>
      <Projects editable />
    </Provider>,
  );

  const startYear = screen.getByLabelText("Project date range start year");
  expect(startYear).toHaveAttribute("inputmode", "numeric");

  for (const year of ["2", "20", "202", "2025"]) {
    fireEvent.change(startYear, { target: { value: year } });
    expect(startYear).toHaveValue(year);
  }

  expect(store.getState().projects[0].startMonth).toBe("");
  expect(store.getState().projects[0].startYear).toBe("2025");
});
