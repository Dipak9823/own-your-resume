import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import StartEndDateField from "./index";

test("uses the original month/year fields and validates reversed ranges", () => {
  const onChange = vi.fn();
  const { unmount } = render(
    <StartEndDateField
      value={{ startMonth: "", startYear: "", endMonth: "", endYear: "" }}
      onChange={onChange}
    />,
  );

  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  unmount();

  const secondRender = render(
    <StartEndDateField
      value={{
        startMonth: "Jan",
        startYear: "2025",
        endMonth: "Dec",
        endYear: "2024",
      }}
      onChange={onChange}
    />,
  );
  expect(screen.getByLabelText("Date range start month")).toHaveAttribute(
    "type",
    "text",
  );
  expect(screen.getByLabelText("Date range end year")).toHaveAttribute(
    "type",
    "text",
  );
  expect(screen.getByRole("alert")).toHaveTextContent(
    "End date must be after the start date.",
  );

  fireEvent.change(screen.getByLabelText("Date range end year"), {
    target: { value: "2025" },
  });
  expect(onChange).toHaveBeenCalledWith({
    startMonth: "Jan",
    startYear: "2025",
    endMonth: "Dec",
    endYear: "2025",
  });
  secondRender.rerender(
    <StartEndDateField
      value={{
        startMonth: "Jan",
        startYear: "2025",
        endMonth: "Dec",
        endYear: "2025",
      }}
      onChange={onChange}
    />,
  );
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
});

test("maps the Present option to the legacy month/year fields", () => {
  const onChange = vi.fn();
  render(
    <StartEndDateField
      groupLabel="Work experience date range"
      allowPresent
      value={{
        startMonth: "Feb",
        startYear: "2023",
        endMonth: "",
        endYear: "",
      }}
      onChange={onChange}
    />,
  );

  fireEvent.click(screen.getByRole("checkbox", { name: "Present" }));
  expect(onChange).toHaveBeenCalledWith({
    startMonth: "Feb",
    startYear: "2023",
    endMonth: "Present",
    endYear: "",
  });
});
