import PageHero from "@/components/PageHero";
import { kenyaWave, programmeSports } from "@/lib/content";
import { photos } from "@/lib/photos";

export const metadata = { title: "Emerging sports" };

export default function SportsPage() {
  return (
    <>
      <PageHero
        kicker="Kenya is adding codes, not only clubs"
        title="New games, low gates."
        lede="Football, athletics, and rugby still carry the country. Alongside them, a second generation of sports is finding courts, school halls, and parking-lot pitches."
        image={photos.fieldDay.src}
        imageAlt={photos.fieldDay.alt}
      />
      <section className="band paper">
        <div className="wrap">
          <p className="tag">Inside Ni-Wakati sessions</p>
          <h2 className="statement">Sports the founders say they have put in young people’s hands.</h2>
          <div className="sport-grid" style={{ marginTop: "1.5rem" }}>
            {programmeSports.map((sport) => (
              <article className="sport" key={sport.name}>
                <h3>{sport.name}</h3>
                <p>{sport.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="band cream">
        <div className="wrap">
          <p className="tag">Rising across Kenya</p>
          <h2 className="statement">The wider wave, from reporting and from the founder’s own match days.</h2>
          <div style={{ marginTop: "1.4rem" }}>
            {kenyaWave.map((sport) => (
              <details className="acc" key={sport.name}>
                <summary>{sport.name}</summary>
                <p>{sport.note}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
