import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SiteFooter } from "./site-footer";

describe("SiteFooter", () => {
  it("shows the exact legal entity name in a contentinfo landmark", () => {
    render(<SiteFooter />);

    expect(
      within(screen.getByRole("contentinfo")).getByText(
        /^© \d{4} Sanganak Works Private Limited$/,
      ),
    ).toBeInTheDocument();
  });

  it("lists the CIN, registered office and contact address", () => {
    render(<SiteFooter />);
    const footer = within(screen.getByRole("contentinfo"));

    expect(footer.getByText("CIN U62010UW2026PTC259543")).toBeInTheDocument();
    expect(
      footer.getByText(
        "Registered office: E-1504, RG Residency, Sector 120, Noida, Uttar Pradesh 201301, India",
      ),
    ).toBeInTheDocument();
    expect(footer.getByRole("link", { name: "contact@sanganak.ai" })).toHaveAttribute(
      "href",
      "mailto:contact@sanganak.ai",
    );
  });
});
