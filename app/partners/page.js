import PageHero from "@/components/PageHero";
import { photos } from "@/lib/photos";

export const metadata = { title: "Partners" };

export default function PartnersPage() {
  return (
    <>
      <PageHero
        kicker="Hospitality, technology, and a mentor"
        title="The people beside the work."
        lede="Ni-Wakati’s own accounts place a Kilifi hotel, a sports app, and Paralympic champion Henry Wanyoike inside the same idea: sport that a community can host, watch, and join."
        image={photos.finish.src}
        imageAlt="Runners in Lyvely shirts together at an outdoor finish arch"
      />
      <section className="band paper">
        <div className="wrap cards">
          <article className="card">
            <p className="tag">Hospitality · Kilifi</p>
            <h3>Lemach Hotel</h3>
            <p>
              Lemach Hotel, also written Le Mach, is the coast partner in
              Kilifi. Owner Joseph Mbugua joined a Gateball session in Nairobi
              and committed to a Gateball and lawn-bowling training space at
              the refurbished hotel.
            </p>
            <p>
              Ni-Wakati describes the hotel as the hospitality side of a
              sports-tourism plan for the coast: walking football, gateball,
              and beach gateball, with local jobs around the events. One idea
              still under discussion is Lemach hosting an Africa Beach
              Dodgeball Championship in Kilifi in 2027. That is a conversation,
              not a confirmed fixture.
            </p>
          </article>
          <article className="card">
            <p className="tag">Technology · UAE</p>
            <h3>Lyvely</h3>
            <p>
              Lyvely powered the Arabuko-Sokoke Elephant Trail Run in October
              2026, which Blaze Sports Marketing and Ni-Wakati organised
              together. Denyse Cherie wrote that the forest trails ran from 17
              to 25 October, with a virtual run open alongside them.
            </p>
            <p>
              With Racemate, Lyvely brought a forest dashboard and live
              streaming, so people who were not in Kilifi could still take
              part. In the same season the partners sat with the hotel and
              with Henry Wanyoike to talk about using the app to carry emerging
              sports, starting with gateball, beyond the field.
            </p>
          </article>
          <article className="card">
            <p className="tag">Mentor</p>
            <h3>Henry Wanyoike</h3>
            <p>
              Henry Wanyoike is Kenya’s Paralympic world champion and a
              visually impaired athlete. Steve Muturi calls him Ni-Wakati’s
              mentor. In September 2025 the organisation publicly stood with
              him as he lined up for the Berlin Marathon.
            </p>
            <p>
              He is also on the start line of their events. The Henry Wanyoike
              Foundation flagged off the Arabuko-Sokoke run, and he was in the
              room when Lemach, Lyvely, and Ni-Wakati discussed taking gateball
              to Kilifi. His role is the standard the sessions point at:
              ability ahead of disability, and a path for the next athlete.
            </p>
          </article>
        </div>
      </section>
      <section className="band cream">
        <div className="wrap prose">
          <h2>One run, three roles</h2>
          <p>
            The Arabuko-Sokoke Elephant Trail Run is the clearest place they
            meet. Henry Wanyoike’s foundation sent the runners off. Lyvely kept
            the race open to people who could not be in the forest. Lemach and
            the Kilifi visit sit on the same coast, turning a finish line into
            a reason to stay: accommodation, training, and a sporting reason
            to come to Kilifi.
          </p>
          <p className="sources">
            Drawn from Ni-Wakati, Steve Muturi, and Denyse Cherie’s public
            posts in 2025 and 2026, including the Kilifi sports-tourism note
            and the Arabuko-Sokoke run.
          </p>
        </div>
      </section>
    </>
  );
}
