import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import CounsellorsPage, { metadata } from "./page";

function main() {
  return screen.getByRole("main");
}

describe("Services for counsellors route", () => {
  it("uses the site title rule and a single h1", () => {
    render(<CounsellorsPage />);

    expect(metadata.title).toBe("Services for Counsellors · Sanganak");
    expect(within(main()).getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(
      within(main()).getByRole("heading", { level: 1, name: "Your counselling, with an AI team behind it." }),
    ).toBeInTheDocument();
    expect(within(main()).getByRole("link", { name: "SERVICES" })).toHaveAttribute("href", "/services");
  });

  it("lists the three counselling offers, with the Saras link following the site convention", () => {
    render(<CounsellorsPage />);

    const offers = within(main()).getByRole("heading", { level: 2, name: "What we would build with you" }).closest("section")!;
    expect(within(offers).getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual([
      "An AI mentor for every student",
      "Agents for the admin load",
      "Saras GMAT for your students",
    ]);
    expect(offers).toHaveTextContent("A counsellor dashboard that flags who is slipping");
    expect(offers).toHaveTextContent("Application tracking: documents, recommendation letters, SOP versions, portal status");
    expect(offers).toHaveTextContent("Free and invite-only through 2026");
    const saras = within(offers).getByRole("link", { name: /See Saras GMAT/ });
    expect(saras).toHaveAttribute("href", "https://sarasgmat.com");
    expect(saras).toHaveAttribute("target", "_blank");
    expect(saras).toHaveAttribute("rel", "noopener");
  });

  it("shows the four engagement steps in order and keeps the commercial wording", () => {
    render(<CounsellorsPage />);

    const steps = within(main()).getByRole("heading", { level: 2, name: "How an engagement runs" }).closest("section")!;
    expect(within(steps).getAllByRole("heading", { level: 3 }).map((h) => h.textContent)).toEqual([
      "AI Workflow Audit",
      "Configure to your method",
      "Test, then tune with you",
      "Go live and measure",
    ]);
    expect(steps).toHaveTextContent("ABOUT TWO WEEKS");
    expect(steps).toHaveTextContent("A 60-minute call on how your practice runs. A plan in 3 days.");
    expect(steps).toHaveTextContent("sign off before anything goes live");
    expect(steps).toHaveTextContent("One workflow, one agent, scoped per project.");
  });

  it("states the ground rules and the example pilot", () => {
    render(<CounsellorsPage />);

    for (const rule of ["Your judgement stays final.", "No ghostwriting.", "Parents in the loop.", "Your data stays yours."]) {
      expect(within(main()).getByText(rule)).toBeInTheDocument();
    }
    const pilot = within(main()).getByRole("heading", { level: 2, name: "Example first pilot: Seminar and enquiry follow-up" }).closest("section")!;
    expect(pilot).toHaveTextContent("We measure: reply time · consultations booked · hours saved.");
  });

  it("offers the intro booking, the contact email and the printable one-pager", () => {
    render(<CounsellorsPage />);

    expect(within(main()).getByRole("link", { name: "Book a free 20-minute intro →" })).toHaveAttribute(
      "href",
      "https://cal.com/samyak-sahu/intro",
    );
    expect(within(main()).getByRole("link", { name: "contact@sanganak.ai" })).toHaveAttribute(
      "href",
      "mailto:contact@sanganak.ai",
    );
    expect(within(main()).getByRole("link", { name: /Download \/ print the one-pager/ })).toHaveAttribute(
      "href",
      "/services/counsellors/one-pager",
    );
  });

  it("names no prospect, programme, competitor or price and makes no outcome claim", () => {
    render(<CounsellorsPage />);

    expect(main()).not.toHaveTextContent(/Alok|Bansal|Elevate|MAAP|AI Scholar/);
    expect(main()).not.toHaveTextContent(/[₹$€£]|\bINR\b|\bUSD\b|per month|\/mo\b/i);
    expect(main()).not.toHaveTextContent(/guarantee|testimonial|\d+%|\d+x\b/i);
  });
});
