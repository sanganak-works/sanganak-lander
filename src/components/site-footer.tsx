// The legal entity name must appear verbatim on every page (Meta Business
// Verification, AWS Activate). Keep "Sanganak" as the brand everywhere else.
export const LEGAL_NAME = "Sanganak Works Private Limited";
export const CIN = "U62010UW2026PTC259543";
export const REGISTERED_OFFICE =
  "E-1504, RG Residency, Sector 120, Noida, Uttar Pradesh 201301, India";
export const CONTACT_EMAIL = "contact@sanganak.ai";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-block">
        {/* One string, so the legal name is contiguous in the server HTML. */}
        <p>{`© ${new Date().getFullYear()} ${LEGAL_NAME}`}</p>
        <p>{`CIN ${CIN}`}</p>
      </div>
      <address className="footer-block">
        <p>{`Registered office: ${REGISTERED_OFFICE}`}</p>
        <p>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
      </address>
    </footer>
  );
}
