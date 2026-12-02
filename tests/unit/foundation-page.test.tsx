import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { cleanup } from "@testing-library/react";
import { FoundationPage } from "../../src/components/foundation-page";

afterEach(cleanup);

describe("foundation homepage", () => {
  it("renders its main landmark and application status", () => {
    render(<FoundationPage />);

    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(
      screen.getByText(/Foundation status: the application is running/),
    ).toBeVisible();
  });

  it("shows the agreed project branding", () => {
    render(<FoundationPage />);

    expect(
      screen.getByRole("heading", { name: "SIBAU Unfiltered" }),
    ).toBeVisible();
    expect(screen.getByText("Institute of Bills & Assignments")).toBeVisible();
    expect(
      screen.getByText("Excellence in Education. Bankruptcy in Practice."),
    ).toBeVisible();
  });

  it("shows the unofficial parody disclosure", () => {
    render(<FoundationPage />);

    expect(screen.getByRole("note")).toHaveTextContent(
      "Unofficial student parody",
    );
    expect(screen.getByRole("note")).toHaveTextContent("Not affiliated");
  });
});
