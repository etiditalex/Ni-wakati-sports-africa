import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { org } from "@/lib/content";
import { photos } from "@/lib/photos";

export const metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Nairobi"
        title="Contact us."
        lede="For a school, a partnership, a session, or the CONIFA side. Leave a note here, and use LinkedIn while this preview has no mail server."
        image={photos.hall.src}
        imageAlt={photos.hall.alt}
      />
      <section className="band paper">
        <div className="wrap contact-grid">
          <div>
            <h2>Visit the idea, then the hub.</h2>
            <p>
              Ni-Wakati Sports Africa
              <br />
              {org.place}
            </p>
            <p>
              A public street address, phone number, and inbox were not on the
              pages used to research this site. Those can be dropped in the
              moment you have the lines you want published.
            </p>
            <p>
              <a href={org.linkedin}>Organisation on LinkedIn</a>
              <br />
              <a href={org.steve}>Steve Muturi</a>
              <br />
              <a href={org.denyse}>Denyse Cherie</a>
              <br />
              <a href={org.conifa}>Ni-Wakati Sports FC on CONIFA</a>
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
