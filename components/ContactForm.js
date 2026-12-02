"use client";

import { useState } from "react";
import { interests } from "@/lib/content";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event) {
    event.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <p className="note" role="status">
        Thank you. This preview does not send email yet, so your note stays in
        the browser. Use the LinkedIn pages on this site until Ni-Wakati connects
        a live inbox.
      </p>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <label className="field">
        <span>First name</span>
        <input name="first" required autoComplete="given-name" />
      </label>
      <label className="field">
        <span>Last name</span>
        <input name="last" required autoComplete="family-name" />
      </label>
      <label className="field wide">
        <span>Email</span>
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label className="field wide">
        <span>Subject</span>
        <input name="subject" required />
      </label>
      <label className="field wide">
        <span>Message</span>
        <textarea name="message" required />
      </label>
      <fieldset className="field wide">
        <legend>I am writing about</legend>
        <div className="checks">
          {interests.map((item) => (
            <label key={item}>
              <input type="checkbox" name="about" value={item} />
              {item}
            </label>
          ))}
        </div>
      </fieldset>
      <button className="btn btn-red" type="submit">
        Submit
      </button>
    </form>
  );
}
