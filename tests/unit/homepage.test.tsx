import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { HomePage } from "@/components/homepage";
import { SiteHeader } from "@/components/site-header";
import { FeaturePreview } from "@/components/feature-preview";

afterEach(cleanup);

describe("institutional parody frontend", () => {
  it("renders the complete homepage with the news, services, statistics, and store preview", () => {
    render(<HomePage />);
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Your future starts here.",
    );
    for (const title of [
      "Latest announcements",
      "Academic pathways",
      "Student services & resource portals",
      "Department of Questionable Statistics",
      "Academic survival supplies",
    ]) {
      expect(screen.getByRole("heading", { name: title })).toBeVisible();
    }
    expect(
      screen.getByText(/All figures below are fictional satire/),
    ).toBeVisible();
    expect(screen.getByText(/No products can be purchased yet/)).toBeVisible();
  });

  it("shows the project identity and a visible unofficial disclaimer", () => {
    render(<SiteHeader />);
    expect(
      screen.getByRole("link", { name: /SIBAU Unfiltered, homepage/ }),
    ).toBeVisible();
    expect(screen.getByText(/Institute of Bills & Assignments/)).toBeVisible();
    expect(
      screen.getByText("Excellence in Education. Bankruptcy in Practice."),
    ).toBeVisible();
    expect(screen.getByRole("note")).toHaveTextContent(
      "Unofficial student parody",
    );
    expect(screen.getByRole("note")).toHaveTextContent("Not affiliated");
    expect(
      screen.getByRole("navigation", { name: "Main navigation" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("navigation", { name: "Mobile navigation" }),
    ).toBeInTheDocument();
  });

  it("does not present a future service as a working account or transaction", () => {
    render(<FeaturePreview slug="login" />);
    expect(screen.getByText("Planned feature · Not implemented")).toBeVisible();
    expect(
      screen.getByText(/no login form or authentication service/),
    ).toBeVisible();
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Return to homepage/ }),
    ).toHaveAttribute("href", "/");
  });
});
