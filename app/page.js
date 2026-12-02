import Link from "next/link";
import { photos } from "@/lib/photos";

const frames = [
  { photo: photos.climate, caption: "Grow the game, grow the place" },
  { photo: photos.finish, caption: "Finish lines, shared" },
  { photo: photos.care, caption: "Care beside the fixture" },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <img className="hero-photo" src={photos.pitch.src} alt={photos.pitch.alt} />
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="kicker">Nairobi · Non-profit · Multi-sport</p>
            <h1>Ni-Wakati</h1>
            <p className="founded">IT’S TIME</p>
            <h2>
              Where a locked club gate becomes an open field. Emerging sports,
              girls’ play, adaptive sessions, and a CONIFA football name for
              communities that were priced out.
            </h2>
            <p className="sub">
              A right to play. A pathway after the final whistle. Built in
              Nairobi, aimed at the towns and the peoples around it.
            </p>
            <div className="hero-actions">
              <Link href="/about" className="btn btn-line">
                Explore the movement
              </Link>
              <Link href="/conifa" className="btn btn-red">
                CONIFA membership
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="band cream">
        <div className="wrap">
          <p className="eyebrow">About the name.</p>
          <h2 className="statement">
            Ni-Wakati is Swahili for “it’s time”. Steve Muturi formed it after
            tennis club fees and the cost of kit ended his own chance to go
            further. The organisation exists so the next child does not meet
            that same door.
          </h2>
          <Link className="link-more" href="/about">
            Read the story
          </Link>
        </div>
      </section>

      <section className="band deep">
        <div className="wrap split">
          <div>
            <p className="kicker">What the record shows</p>
            <h2 className="statement">
              A Nairobi hub, a widening map, and numbers that partners have
              already said out loud.
            </h2>
          </div>
          <p>
            The founder’s sustainable-sport profile speaks of more than 5,000
            lives reached. When Johnnie Perkins joined the advisory board in
            2026, he described 250 coaches, 500-plus athletes including 50 or
            more para-athletes, 100-plus schools and communities, and 20-plus
            international partnerships. Lives and registered athletes are
            different counts. Both are left here as published.
          </p>
        </div>
        <div className="wrap">
          <div className="stats">
            <div className="stat">
              <b>5,000+</b>
              <span>lives the founder says the work has touched</span>
            </div>
            <div className="stat">
              <b>500+</b>
              <span>athletes named in the 2026 advisory note</span>
            </div>
            <div className="stat">
              <b>45%</b>
              <span>girls in sessions, on the founder’s profile</span>
            </div>
            <div className="stat">
              <b>6 towns</b>
              <span>Nairobi, then Mombasa, Nakuru, Eldoret, Kisumu, Nyeri</span>
            </div>
          </div>
          <p className="fine">
            Sources: Steve Muturi’s Global Sustainable Sport profile, and
            Johnnie Perkins’s October 2026 note on joining the advisory board.
          </p>
        </div>
      </section>

      <section className="slogan">
        <img className="slogan-photo" src={photos.team.src} alt={photos.team.alt} />
        <div>
          <p className="kicker">Kenya’s next playing fields</p>
          <h2>Emerging sports, not a waiting list.</h2>
        </div>
      </section>

      <section className="band paper">
        <div className="wrap">
          <p className="eyebrow">From the sessions.</p>
          <div className="frame-row">
            {frames.map((frame) => (
              <figure className="frame" key={frame.caption}>
                <img src={frame.photo.src} alt={frame.photo.alt} />
                <figcaption>{frame.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="band paper">
        <div className="wrap quotes">
          <article className="quote">
            <p className="who">Steve Muturi, Founder</p>
            <p>“Sports for a Better World.”</p>
          </article>
          <article className="quote">
            <p className="who">Denyse Cherie, Co-founder</p>
            <p>
              Every young person has the opportunity to grow and thrive.
            </p>
          </article>
          <Link className="link-more" href="/founders">
            Meet the founders
          </Link>
        </div>
      </section>

      <section className="band deep">
        <div className="wrap contact-grid">
          <div>
            <h2 className="statement">Write to the movement.</h2>
            <p>
              Schools, federations, brands, and coaches. Ni-Wakati has not
              published a public phone line on the pages reviewed for this
              site, so the form is the front door and LinkedIn is the live
              path until an inbox is connected.
            </p>
            <p>
              Nairobi, Kenya
              <br />
              CONIFA member association: Ni-Wakati Sports FC
            </p>
          </div>
          <div>
            <Link href="/contact" className="btn btn-line">
              Open the contact form
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
