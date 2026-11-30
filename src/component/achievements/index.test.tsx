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

  fireEvent.click(screen.getByRole("button", { name: "Add Achievement" }));

  const fields = container.querySelectorAll('[contenteditable="true"]');
  expect(fields).toHaveLength(2);
  fireEvent.input(fields[0], { target: { innerText: "Community Award" } });

  expect(store.getState().achievements).toEqual([
    expect.objectContaining({ title: "Community Award" }),
  ]);
});

test("adds and removes achievement cards with the shared project controls", () => {
  store.dispatch(resetAchievements());
  render(
    <Provider store={store}>
      <Achievement editable />
    </Provider>,
  );

  fireEvent.click(screen.getByRole("button", { name: "Add Achievement" }));
  fireEvent.click(screen.getByRole("button", { name: "Add Achievement" }));
  expect(store.getState().achievements).toHaveLength(2);
  expect(screen.getAllByTitle("Delete Project")).toHaveLength(2);

  fireEvent.click(screen.getAllByTitle("Delete Project")[1]);
  expect(store.getState().achievements).toHaveLength(1);
});
