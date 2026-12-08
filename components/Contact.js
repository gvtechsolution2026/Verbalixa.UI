"use client";
import { useState } from "react";

export default function Contact() {
  const [sent, setSent] = useState(false);
  function onSubmit(e) {
    e.preventDefault();
    // TODO: send to your backend, e.g. fetch("/api/contact", { method: "POST", body: new FormData(e.target) })
    setSent(true);
  }
  if (sent) return <p className="sent" role="status">Thanks — we’ll reply within one working day.</p>;
  return (
    <form onSubmit={onSubmit} className="form">
      <label>Your name<input name="name" required autoComplete="name" /></label>
      <label>Work email<input name="email" type="email" required autoComplete="email" /></label>
      <label className="wide">What are you trying to fix or build?<textarea name="message" rows={4} required /></label>
      <button className="btn" type="submit">Send message</button>
    </form>
  );
}
