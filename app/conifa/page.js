import PageHero from "@/components/PageHero";
import { org } from "@/lib/content";
import { photos } from "@/lib/photos";

export const metadata = { title: "CONIFA" };

export default function ConifaPage() {
  return (
    <>
      <PageHero
        kicker="Member association · Africa"
        title="A people, a football name, a seat."
        lede="CONIFA is the Confederation of Independent Football Associations: the football body for teams that sit outside FIFA. Ni-Wakati Sports FC is one of its newest African members."
        image={photos.team.src}
        imageAlt={photos.team.alt}
      />
      <section className="band paper">
        <div className="wrap prose">
          <p>
            CONIFA’s 2025 activity report says the executive committee approved
            Ni-Wakati Sports FC among six new members that cycle. The member
            page describes who the team stands for: the Pokot and the Maasai.
          </p>
          <p>
            The Maasai are a Nilotic people of southern Kenya and northern
            Tanzania, about 1.2 million people on CONIFA’s count. The Pokot
            live in West Pokot County and Baringo County in Kenya, and in the
            Pokot area of eastern Karamoja in Uganda, about 1 million people
            on the same page.
          </p>
          <p>
            On 19 January 2026, CONIFA Africa President Ngala Maimo Wajiri
            wrote that NI-WAKATI Sports Club of Kenya had been voted in by the
            global executive committee, pending the AGM, after his working
            visit to Kenya. He framed the vote as a place for Maasai and Pokot
            voices, identity, and talent inside the CONIFA football family. A
            week later CONIFA’s own channels welcomed Ni-Wakati FC “to our
            global community of peace, humanity and friendship through sports.”
          </p>
          <p>
            The activity report lists six African members — Kabylie, Biafra,
            Katanga, Dadaab, Ni-Wakati, and Yoruba — together standing for
            about 113.5 million people on CONIFA’s arithmetic. The report
            spells the Dadaab member as “Daddab”.
          </p>
          <h2 style={{ fontSize: "2rem", margin: "2rem 0 0.8rem" }}>
            What the non-profit and the CONIFA side share
          </h2>
          <p>
            Ni-Wakati Sports Africa is the Nairobi non-profit. Ni-Wakati Sports
            FC is the name on the CONIFA roll. Public pages do not print an
            organisation chart that ties every coach to every federation seat,
            so this site does not invent one. What they share is already in
            the language both sides use.
          </p>
          <p>
            Both refuse the idea that a costly club or a FIFA membership is
            the only door into football. CONIFA’s line is peace, humanity, and
            friendship, and a pitch for peoples who are otherwise unseen.
            Ni-Wakati’s line is the right to play, girls in the session,
            adaptive sport, and codes that do not require a membership card.
            The January 2026 welcome made the Maasai and Pokot communities the
            people that football identity represents.
          </p>
          <p className="sources">
            Primary pages:{" "}
            <a href={org.conifa}>CONIFA member profile</a> and the 2025
            activity report on conifa.org. Ngala Maimo Wajiri’s announcement
            is on his LinkedIn post of 19 January 2026.
          </p>
        </div>
      </section>
      <section className="band redband">
        <div className="wrap">
          <h2 className="statement">
            Representation is the point. The shirt is how a people who already
            exist get a fixture list.
          </h2>
        </div>
      </section>
    </>
  );
}
