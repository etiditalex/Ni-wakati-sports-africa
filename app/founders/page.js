import PageHero from "@/components/PageHero";
import { org } from "@/lib/content";
import { photos } from "@/lib/photos";

export const metadata = { title: "People" };

export default function FoundersPage() {
  return (
    <>
      <PageHero
        kicker="Founder and co-founder"
        title="Two people, one argument."
        lede="Talent in Kenya is not the scarce thing. Access is. That is the sentence both founders keep returning to."
        image={photos.walking.src}
        imageAlt={photos.walking.alt}
      />
      <section className="band paper">
        <div className="wrap people">
          <article className="person">
            <p className="role">Founder · Sports director</p>
            <h2>Steve Muturi</h2>
            <p>
              Steve Muturi is a sports leader and the founder of Ni-Wakati
              Sports Africa. He promotes emerging sports, with more than ten
              years of planning, organising, and running grassroots and
              mass-participation initiatives across Kenya and Africa.
            </p>
            <p>
              He works in community engagement, youth sports development,
              strategic partnerships, and sport tourism, and he uses sport for
              social transformation, inclusion, and economic growth.
            </p>
            <p>Sports for a Better World.</p>
            <p className="role">Core competencies</p>
            <ul className="skills">
              <li>Sports programme management</li>
              <li>Mass-participation events, including marathons and tournaments</li>
              <li>Strategic planning and project leadership</li>
              <li>Community engagement and outreach</li>
              <li>International sports partnerships</li>
              <li>Youth talent development</li>
              <li>Sponsorship and stakeholder relations</li>
              <li>Sports tourism promotion</li>
              <li>Volunteer management</li>
              <li>Monitoring and impact evaluation</li>
            </ul>
            <p>
              <a href={org.steve}>LinkedIn</a>
              {" · "}
              <a href={org.steveProfile}>Global Sustainable Sport</a>
            </p>
          </article>
          <article className="person">
            <p className="role">Co-founder · Executive lead</p>
            <h2>Denyse Cherie</h2>
            <p>
              Denyse Cherie is co-founder and executive lead of Ni-Wakati
              Sports Africa. She works with youth, women, and marginalised
              communities through sport, the creative arts, and education.
            </p>
            <p>
              She leads women’s football, youth film and media training,
              academic support for children, and adaptive sport for children
              with special needs, so every young person has a chance to grow
              and thrive. A musician, mentor, and advocate for girls, she
              fights FGM, early pregnancy, mental-health stigma, and the health
              risks facing vulnerable teens.
            </p>
            <p>
              Her drive comes from her mother, a former top athlete in long
              tennis, whose example of excellence and community impact still
              guides how Denyse mentors the next generation. She is also a
              special-events specialist, designing programmes and partnerships
              that raise voices, move people to act, and leave a lasting
              change.
            </p>
            <p>
              <a href={org.denyse}>LinkedIn</a>
            </p>
          </article>
        </div>
      </section>
      <section className="band cream">
        <div className="wrap prose">
          <h2>Around them</h2>
          <p>
            In October 2026, Johnnie Perkins announced that he was joining
            Ni-Wakati’s advisory board, describing a Nairobi non-profit and a
            link between Africa and North America around youth, community, and
            sport. CONIFA Africa’s president, Ngala Maimo Wajiri, is the person
            who publicly confirmed the football membership after his Kenya
            visit. Neither note is a full board list. If Ni-Wakati publishes
            officers beyond these names, this page should be updated to match.
          </p>
        </div>
      </section>
    </>
  );
}
