import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { RegistrationForm } from "./index";

test("validates required registration fields and password confirmation", () => {
  const onSubmit = vi.fn();
  render(<RegistrationForm onSubmit={onSubmit} />);

  const form = screen.getByRole("button", { name: /create account/i }).closest("form")!;
  fireEvent.submit(form);

  expect(screen.getByText("Enter your name.")).toBeInTheDocument();
  expect(screen.getByText("Enter a valid email address.")).toBeInTheDocument();
  expect(onSubmit).not.toHaveBeenCalled();

  fireEvent.change(screen.getByLabelText("Full name"), {
    target: { value: "Ada Lovelace" },
  });
  fireEvent.change(screen.getByLabelText("Email address"), {
    target: { value: "ada@example.com" },
  });
  fireEvent.change(screen.getByLabelText("Password"), {
    target: { value: "long-password" },
  });
  fireEvent.change(screen.getByLabelText("Confirm password"), {
    target: { value: "different-password" },
  });
  fireEvent.submit(form);

  expect(screen.getByText("Passwords do not match.")).toBeInTheDocument();
  expect(onSubmit).not.toHaveBeenCalled();
});
