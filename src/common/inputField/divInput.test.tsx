import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { resumeFieldSchemas } from "../../validation/resume";
import userEvent from "@testing-library/user-event";
import DivInput from "./divInput";

test("shows accessible inline feedback immediately and clears it on correction", async () => {
  const user = userEvent.setup();
  const onChange = vi.fn();
  render(
    <DivInput
      label="Name"
      placeholder=""
      value=""
      maxLength={3}
      onChange={onChange}
    />,
  );

  const field = screen.getByRole("textbox", { name: "Name" });
  expect(field).toHaveAttribute("aria-invalid", "false");

  await user.click(field);
  await user.type(field, "long");

  expect(screen.getByRole("alert")).toHaveTextContent(
    "Use 3 characters or fewer.",
  );
  expect(field).toHaveAttribute("aria-invalid", "true");
  expect(field).toHaveAttribute("aria-describedby");

  await user.clear(field);
  await user.type(field, "ok");
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  expect(field).toHaveAttribute("aria-invalid", "false");
});

test("reports required empty core fields on blur and clears errors when completed", async () => {
  const user = userEvent.setup();
  render(
    <DivInput
      label="Name"
      placeholder=""
      value=""
      onChange={vi.fn()}
      validationSchema={resumeFieldSchemas.name}
    />,
  );

  const field = screen.getByRole("textbox", { name: "Name" });
  await user.click(field);
  await user.tab();

  expect(screen.getByRole("alert")).toHaveTextContent("Name is required.");
  expect(field).toHaveAttribute("aria-invalid", "true");

  await user.click(field);
  await user.type(field, "Ada");
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  expect(field).toHaveAttribute("aria-invalid", "false");
});

test("enforces a three-character minimum for the resume name", async () => {
  const user = userEvent.setup();
  render(
    <DivInput
      label="Name"
      placeholder=""
      value=""
      onChange={vi.fn()}
      validationSchema={resumeFieldSchemas.name}
    />,
  );
  const field = screen.getByRole("textbox", { name: "Name" });

  await user.click(field);
  await user.type(field, "Al");
  expect(screen.getByRole("alert")).toHaveTextContent(
    "Name must be at least 3 characters.",
  );
  expect(field).toHaveAttribute("aria-invalid", "true");

  await user.type(field, "e");
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
});
