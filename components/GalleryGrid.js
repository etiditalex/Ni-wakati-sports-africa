"use client";

import { useEffect, useState } from "react";

export default function GalleryGrid({ items }) {
  const [open, setOpen] = useState(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <div className="strips">
        {items.map((item) => (
          <figure key={item.src}>
            <button type="button" aria-label={`Open ${item.caption}`} onClick={() => setOpen(item)}>
              <img src={item.src} alt={item.alt} />
            </button>
            <figcaption>{item.caption}</figcaption>
          </figure>
        ))}
      </div>
      {open ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={open.caption}>
          <button type="button" className="lightbox-backdrop" aria-label="Close" onClick={() => setOpen(null)} />
          <figure>
            <img src={open.src} alt={open.alt} />
            <figcaption>{open.caption}</figcaption>
          </figure>
        </div>
      ) : null}
    </>
  );
}
