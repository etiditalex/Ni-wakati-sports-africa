export default function PageHero({ kicker, title, lede, image, imageAlt }) {
  return (
    <section className={image ? "page-hero has-photo" : "page-hero"}>
      {image ? <img className="page-hero-photo" src={image} alt={imageAlt || ""} /> : null}
      <div className="inner">
        <p className="kicker">{kicker}</p>
        <h1>{title}</h1>
        {lede ? <p className="lede">{lede}</p> : null}
      </div>
    </section>
  );
}
