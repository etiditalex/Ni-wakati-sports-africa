import PageHero from "@/components/PageHero";
import { themes } from "@/lib/content";
import { photos } from "@/lib/photos";

export const metadata = { title: "Programmes" };

const towns = ["Nairobi", "Mombasa", "Nakuru", "Eldoret", "Kisumu", "Nyeri"];

export default function ProgrammesPage() {
  return (
    <>
      <PageHero
        kicker="How the work is described"
        title="Eight strands, one hub."
        lede="Partners have called these eight strategic pillars. Ni-Wakati has not posted one canonical list, so the cards below follow what founders and allies actually describe."
        image={photos.climate.src}
        imageAlt={photos.climate.alt}
      />
      <section className="band paper">
        <div className="wrap theme-grid">
          {themes.map((theme) => (
            <article className="theme" key={theme.title}>
              <h3>{theme.title}</h3>
              <p>{theme.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="band cream">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Where it plays.</p>
            <h2 className="statement">
              A multi-sport hub in Nairobi, then the five cities on the
              founder’s map.
            </h2>
            <ul className="towns">
              {towns.map((town) => (
                <li key={town}>{town}</li>
              ))}
            </ul>
          </div>
          <div className="prose">
            <p>
              Population figures on the founder’s profile — about 1.4 million
              in Mombasa, and smaller counts for Nakuru, Eldoret, Kisumu, and
              Nyeri — are the reason those towns are named. They are a target
              map, not a claim that a hub is already open in each city.
            </p>
            <p>
              A Furahia Life (“enjoy life”) marathon was planned for 2025 with
              grassroots partners. Treat that as a stated intention from the
              profile, and ask the team which edition ran.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
