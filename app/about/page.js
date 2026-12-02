import Link from "next/link";
import { org } from "@/lib/content";
import { photos } from "@/lib/photos";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <section className="about-hero">
        <img src={photos.pitch.src} alt="" />
        <h1>A legacy of access.</h1>
      </section>

      <section className="about-story">
        <div className="wrap about-story-grid">
          <h2>Where a fee became a reason to start.</h2>
          <div>
            <p>
              The name is the mission. In Swahili, ni wakati means it is time.
              Steve Muturi, sports director and founder, has told the story in
              public: gymnastics in primary school, tennis and table tennis in
              high school, then a stop, because a tennis club’s membership and
              the price of equipment were out of reach. He built Ni-Wakati for
              the underserved estates of Nairobi and the satellite towns around
              the capital.
            </p>
            <p>
              Public dates do not agree on a single year. The LinkedIn company
              page says the non-profit was founded in 2021. Steve’s founder role
              is listed from September 2023, and Denyse Cherie’s co-founder role
              from August 2024. An October 2026 advisory announcement describes
              the husband-and-wife team as founding the organisation in 2023.
              This site keeps that spread visible instead of picking a year the
              record does not settle.
            </p>
          </div>
        </div>
      </section>

      <section className="about-collage" aria-label="Ni-Wakati in pictures">
        <div className="collage">
          <img className="shot shot-left" src={photos.fieldDay.src} alt={photos.fieldDay.alt} />
          <img className="shot shot-mid" src={photos.care.src} alt={photos.care.alt} />
          <img className="shot shot-right" src={photos.finish.src} alt={photos.finish.alt} />
        </div>
      </section>

      <section className="band paper">
        <div className="wrap beliefs">
          <article className="belief">
            <h2>Steve Muturi</h2>
            <p className="belief-line">“Sports for a Better World.”</p>
            <p>
              Founder and sports director. The work he describes starts from a
              right to play, then opens codes a child can begin without a
              private-club bill: pickleball, dodgeball, freestyle trampoline,
              jump rope, and flag football. Public profiles put girls at about
              45% of sessions, with women coaching across disciplines.
            </p>
          </article>
          <article className="belief belief-late">
            <h2>Denyse Cherie</h2>
            <p className="belief-line">
              “Every young person has the opportunity to grow and thrive.”
            </p>
            <p>
              Co-founder and executive lead. She works with youth, women, and
              marginalised communities through sport, the creative arts, and
              education, leading women’s football, youth film and media
              training, academic support, and adaptive sport for children with
              special needs. She also advocates against FGM, early pregnancy,
              mental-health stigma, and the health risks facing vulnerable teens.
            </p>
          </article>
        </div>
      </section>

      <section className="about-close">
        <div className="wrap about-close-grid">
          <div>
            <h2>A home for every game.</h2>
            <div className="hero-actions">
              <Link className="btn btn-line" href="/programmes">
                See the programmes
              </Link>
              <Link className="btn btn-red" href="/founders">
                Meet the people
              </Link>
            </div>
          </div>
          <div>
            <p>
              Beside the sessions, Ni-Wakati has worked with Ajira Digital so
              at-risk youth can learn e-commerce, remote work, and the habits of
              a team. The founder’s profile says the organisation put in five
              computers and wifi, with government trainers in the room, and that
              young volunteers in sport can earn allowances. Monthly clean-ups,
              river clean-ups, and tree planting sit in the same calendar.
            </p>
            <p className="sources">
              On the record:{" "}
              <a href={org.steveProfile}>Global Sustainable Sport</a>,{" "}
              <a href={org.steve}>Steve Muturi on LinkedIn</a>,{" "}
              <a href={org.denyse}>Denyse Cherie on LinkedIn</a>, and{" "}
              <a href={org.linkedin}>the organisation page</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
