import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import OnePager, { metadata } from "./page";

describe("Counsellors one-pager route", () => {
  it("uses the title rule and marks itself as a printable sheet", () => {
    render(<OnePager />);

    expect(metadata.title).toBe("Counsellors One-Pager · Sanganak");
    const main = screen.getByRole("main");
    expect(main).toHaveAttribute("data-print-sheet");
    expect(within(main).getByRole("heading", { level: 1, name: "Your counselling, with an AI team behind it." })).toBeInTheDocument();
    expect(within(main).getByRole("button", { name: "Print / save as PDF" })).toBeInTheDocument();
    expect(within(main).getByRole("link", { name: /Services for counsellors/ })).toHaveAttribute(
      "href",
      "/services/counsellors",
    );
  });

  it("carries the leave-behind sections with neutral card tags", () => {
    render(<OnePager />);

    const main = screen.getByRole("main");
    expect(within(main).getAllByRole("heading", { level: 3 }).slice(0, 3).map((h) => h.textContent)).toEqual([
      "An AI mentor for every student",
      "Agents for the admin load",
      "Saras GMAT for your students",
    ]);
    expect(main).toHaveTextContent("Sanganak / for counselling practices");
    expect(main).toHaveTextContent("For mentoring and cohorts");
    expect(main).toHaveTextContent("For admissions season");
    expect(main).toHaveTextContent("For postgraduate applicants");
    expect(main).toHaveTextContent("The shift:");
    expect(main).toHaveTextContent("How it runs · about two weeks");
    expect(within(main).getByRole("heading", { level: 3, name: "First pilot: seminar and enquiry follow-up" })).toBeInTheDocument();
  });

  it("replaces the QR code with an email CTA to the owner", () => {
    render(<OnePager />);

    const main = screen.getByRole("main");
    const cta = within(main).getByRole("link", { name: /Email us about an AI Workflow Audit/ });
    expect(cta).toHaveAttribute(
      "href",
      "mailto:samyak@sanganak.ai?subject=Counselling%20practices%3A%20AI%20Workflow%20Audit",
    );
    expect(within(main).queryByAltText(/QR/i)).not.toBeInTheDocument();
  });

  it("names no prospect or programme", () => {
    render(<OnePager />);

    expect(screen.getByRole("main")).not.toHaveTextContent(/Alok|Bansal|Elevate|MAAP|AI Scholar|15-minute/);
  });
});
