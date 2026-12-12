import React from "react";
import { render, screen } from "@testing-library/react";
import RemoteErrorBoundary from "./RemoteErrorBoundary";

test("renders healthy remote content", () => {
  render(<RemoteErrorBoundary name="Remote A"><span>Healthy module</span></RemoteErrorBoundary>);
  expect(screen.getByText("Healthy module")).toBeTruthy();
});

test("isolates a failing remote from the surrounding shell", () => {
  const Broken = () => { throw new Error("remote unavailable"); };
  const log = jest.spyOn(console, "error").mockImplementation(() => {});
  try {
    render(<><span>Shell navigation</span><RemoteErrorBoundary name="Remote A"><Broken /></RemoteErrorBoundary></>);
    expect(screen.getByRole("alert").textContent).toContain("Remote A is unavailable");
    expect(screen.getByText("Shell navigation")).toBeTruthy();
  } finally {
    log.mockRestore();
  }
});
