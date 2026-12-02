const cloud = (path, width) =>
  `https://res.cloudinary.com/dyfnobo9r/image/upload/f_auto,q_auto,w_${width}/${path}`;

export const photos = {
  pitch: {
    src: cloud("v1796211186/1794074184855_ptu8ve.jpg", 2000),
    alt: "Players in green and yellow bibs spread across an open pitch under a wide blue sky",
  },
  team: {
    src: cloud("v1796211186/1794074175341_ypnwvx.jpg", 2000),
    alt: "A mixed team in training bibs posed on an indoor turf pitch",
  },
  finish: {
    src: cloud("v1796211185/1793345561056_jrvmtr.jpg", 1600),
    alt: "A group in matching shirts standing together at an outdoor finish arch",
  },
  climate: {
    src: cloud("v1796211184/1792130482943_eazxpu.jpg", 1600),
    alt: "Volunteers in high-visibility vests under a tent at a grow-the-game clean-up",
  },
  care: {
    src: cloud("v1796211185/1792587163298_issbg0.jpg", 1600),
    alt: "Young people offering haircuts to elders under a white community tent",
  },
  fieldDay: {
    src: cloud("v1796211185/1792587167472_fhlu6b.jpg", 1600),
    alt: "Athletes walking a dry community field on a bright match day",
  },
  hall: {
    src: cloud("v1796211184/1790779684975_mog0k5.jpg", 1800),
    alt: "A full hall of young people facing a speaker on stage",
  },
  walking: {
    src: cloud("v1796211185/1792587171710_xat9jk.jpg", 1600),
    alt: "Two coaches outdoors beside training gear and stacked chairs",
  },
};

export const gallery = [
  { src: cloud("v1796211186/1794074184855_ptu8ve.jpg", 1400), alt: "Players in bibs on an open pitch", caption: "The open pitch" },
  { src: cloud("v1796211186/1794074175341_ypnwvx.jpg", 1400), alt: "A mixed team in training bibs on indoor turf", caption: "Training on the turf" },
  { src: cloud("v1796211185/1793345561056_jrvmtr.jpg", 1400), alt: "A group in Lyvely shirts at a finish arch", caption: "At the finish" },
  { src: cloud("v1796211185/1792587167472_fhlu6b.jpg", 1400), alt: "Athletes walking a community field", caption: "Match day" },
  { src: cloud("v1796211184/1792130482943_eazxpu.jpg", 1400), alt: "Volunteers under a tent at a clean-up", caption: "Grow the game" },
  { src: cloud("v1796211185/1792587163298_issbg0.jpg", 1400), alt: "Young people offering haircuts under a community tent", caption: "Community care" },
  { src: cloud("v1796211185/1792587171710_xat9jk.jpg", 1400), alt: "Two coaches beside training gear", caption: "On the sideline" },
  { src: cloud("v1796211183/1780925027803_pw4kma.jpg", 1400), alt: "Runners under the Nairobi City Marathon finish gantry", caption: "Nairobi City Marathon" },
  { src: cloud("v1796211184/1790779684975_mog0k5.jpg", 1400), alt: "A hall of young people facing a speaker", caption: "A full hall" },
  { src: cloud("v1796211184/1784894180275_hhsdca.jpg", 1400), alt: "A panel on youth opportunity and digital work", caption: "Youth and digital work" },
  { src: cloud("v1796211183/1779533296154_xqs7lv.jpg", 1400), alt: "A speaker beside a slide titled What is Esports", caption: "What is esports" },
  { src: cloud("v1796211184/1779533304693_yav3fs.jpg", 1400), alt: "Four speakers on a sports industry panel", caption: "In the room" },
  { src: cloud("v1796211183/1779533305735_nkdn0x.jpg", 1400), alt: "Three people holding a startup pitch winner banner", caption: "A winning pitch" },
  { src: cloud("v1796211183/1779533300438_mzxqh1.jpg", 1400), alt: "Guests seated along a conference table", caption: "Around the table" },
  { src: cloud("v1796211184/1784894171839_xvnwug.jpg", 1000), alt: "Two men at an international exhibition stand", caption: "At an exhibition" },
  { src: cloud("v1796211182/1779015277167_p8i7rk.jpg", 1000), alt: "A speaker on stage for the International Day of Families", caption: "Speaking for families" },
  { src: cloud("v1796211186/1793954274612_mrw4ad.jpg", 1400), alt: "A group in matching shirts in front of a Kilifi County sign", caption: "Kilifi County" },
  { src: cloud("v1796211185/1793954303087_ti2b71.jpg", 1400), alt: "Three men in Lyvely shirts standing in a large empty room", caption: "A room still opening" },
];
