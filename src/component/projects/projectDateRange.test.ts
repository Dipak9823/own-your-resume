import {
  normalizeProjectDateRange,
  parseProjectDateRange,
} from "./projectDateRange";

test("reads existing project date strings and normalizes them to the shared date shape", () => {
  expect(parseProjectDateRange("2023 - Present")).toEqual({
    startMonth: "Jan",
    startYear: "2023",
    endMonth: "Present",
    endYear: "",
  });

  expect(
    parseProjectDateRange("project-dates:2024-06-15|2025-08-20|"),
  ).toEqual({
    startMonth: "Jun",
    startYear: "2024",
    endMonth: "Aug",
    endYear: "2025",
  });
});

test("migrates existing project date strings to the shared date shape", () => {
  expect(
    normalizeProjectDateRange({
      startEndDate: "Jun 2024 - Aug 2025",
    }),
  ).toEqual({
    startMonth: "Jun",
    startYear: "2024",
    endMonth: "Aug",
    endYear: "2025",
  });
});
