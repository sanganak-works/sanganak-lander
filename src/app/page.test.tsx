import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "./page";

describe("Home", () => {
  it("renders the Paper homepage copy and replacement computer artwork", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Frontier technology, for the rest of the world.",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "We build outcome-oriented AI agents for those outside the tech bubble",
      ),
    ).toBeInTheDocument();
    expect(screen.getByText("01 / BUILD + WRITE + ADVISE")).toBeInTheDocument();
    expect(screen.getByText("COMPUTE / CULTURE")).toBeInTheDocument();
    expect(screen.getByText("sanganak.ai")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Sanganak mascot" })).toHaveAttribute(
      "src",
      expect.stringContaining("logo-crop.png"),
    );
  });

  it("names Saras as the live product right after the hero", () => {
    render(<Home />);

    const product = screen.getByRole("region", { name: "Saras" });
    expect(
      within(product).getByText(/AI GMAT coach that students chat with on WhatsApp/),
    ).toBeInTheDocument();
    expect(within(product).getByText("LIVE SINCE OCTOBER 2026")).toBeInTheDocument();
    expect(within(product).getByRole("link", { name: "sarasgmat.com →" })).toHaveAttribute(
      "href",
      "https://sarasgmat.com",
    );

    const hero = screen.getByRole("region", {
      name: "Frontier technology, for the rest of the world.",
    });
    expect(
      hero.compareDocumentPosition(product) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  it("says who is behind Sanganak", () => {
    render(<Home />);

    const team = screen.getByRole("region", { name: "03 / WHO'S BEHIND IT" });
    expect(
      within(team).getByText(/Samyak Sahu, founder and director/),
    ).toHaveTextContent(/technical program manager at Atlassian/);
  });

  it("links the world headline word to the manifesto", () => {
    render(<Home />);

    expect(screen.queryByText(/enter the manifesto/i)).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "world" })).toHaveAttribute(
      "href",
      "/manifesto",
    );
  });

  it("provides a skip-link target", () => {
    render(<Home />);

    expect(screen.getByRole("link", { name: "Skip to content" })).toHaveAttribute(
      "href",
      "#main-content",
    );
    expect(screen.getByRole("main")).toHaveAttribute("id", "main-content");
  });
});
