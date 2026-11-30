import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { ApiError } from "../../api/client";
import { LoginForm } from "./index";

test("validates login fields on blur and maps backend field errors accessibly", async () => {
  const onSubmit = vi.fn().mockRejectedValue(
    new ApiError("Validation failed", 400, "VALIDATION_ERROR", [
      {
        field: "email",
        message: "Email address is not recognized.",
        code: "INVALID_VALUE",
      },
    ]),
  );
  render(<LoginForm onSubmit={onSubmit} />);

  const email = screen.getByRole("textbox", { name: "Email address" });
  expect(email).toHaveAttribute("aria-invalid", "false");

  fireEvent.change(email, { target: { value: "invalid" } });
  fireEvent.blur(email);
  expect(screen.getByText("Enter a valid email address.")).toBeInTheDocument();

  fireEvent.change(email, { target: { value: "person@example.com" } });
  fireEvent.change(screen.getByLabelText("Password"), {
    target: { value: "correct horse battery staple" },
  });
  fireEvent.submit(screen.getByRole("button", { name: /sign in/i }).closest("form")!);

  await waitFor(() => {
    expect(screen.getByText("Email address is not recognized.")).toBeInTheDocument();
  });
  expect(onSubmit).toHaveBeenCalledWith(
    "person@example.com",
    "correct horse battery staple",
  );
});
