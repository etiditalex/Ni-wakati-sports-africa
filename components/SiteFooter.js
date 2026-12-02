import Link from "next/link";
import { nav, org } from "@/lib/content";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <h2>Become part of it.</h2>
          <Link href="/contact" className="btn btn-red">
            Talk to Ni-Wakati
          </Link>
        </div>
        <div>
          <h2>On this site</h2>
          <div className="foot-links">
            {nav.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2>Ni-Wakati</h2>
          <p>
            {org.place}
            <br />
            Swahili for “{org.swahili}”.
          </p>
          <div className="foot-links">
            <a href={org.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={org.conifa} target="_blank" rel="noreferrer">
              CONIFA member page
            </a>
            <a href={org.steveProfile} target="_blank" rel="noreferrer">
              Founder profile
            </a>
          </div>
        </div>
      </div>
      <p className="legal">
        Ni-Wakati Sports Africa. History and figures on this site follow public
        profiles, partner announcements, and CONIFA’s own pages. They can be
        corrected when the organisation publishes a newer record.
      </p>
    </footer>
  );
}
