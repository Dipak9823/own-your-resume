import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import Achievement from ".";
import { resetAchievements } from "../../store/achievements/achievementsSlice";
import { store } from "../../store";

test("adds and edits achievements when the resume starts empty", () => {
  store.dispatch(resetAchievements());
  Object.defineProperty(window, "crypto", {
    configurable: true,
    value: { randomUUID: () => "achievement-id" },
  });
  const { container } = render(
    <Provider store={store}>
      <Achievement editable />
    </Provider>,
  );

  fireEvent.click(screen.getByRole("button", { name: "Add item" }));

  const fields = container.querySelectorAll('[contenteditable="true"]');
  expect(fields).toHaveLength(2);
  fireEvent.input(fields[0], { target: { innerText: "Community Award" } });

  expect(store.getState().achievements).toEqual([
    expect.objectContaining({ title: "Community Award" }),
  ]);
});
