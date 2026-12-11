"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowUpRight, Check, Clipboard, Coffee, RefreshCw, Star } from "lucide-react";

const destination = "https://q-r.ai/QD5428";
const openings = [
  "A cafe visit is made up of lots of little details, and this is a lovely place to pause and enjoy them.",
  "Some places make it easy to slow down for a while, and this cafe has that kind of welcoming feel.",
  "I always appreciate a cafe experience that feels relaxed and thoughtfully put together.",
  "Finding a comfortable spot to catch up, take a breather, or enjoy a meal can make an ordinary day better.",
  "There is something nice about taking time out at a neighbourhood cafe and enjoying the moment.",
];
const closings = [
  "Overall, it was a positive experience, and I would be happy to visit again. It is a nice option to keep in mind when you are around Pune.",
  "Taken together, those details made the visit feel worthwhile. I would gladly come back and recommend giving it a try if it suits what you are looking for.",
  "The overall experience left me with a good impression. I would happily return and would recommend it to anyone looking for a cafe in Pune.",
  "It is the kind of place I would consider visiting again. My experience was a good one, and I am glad I stopped by.",
];
const tones = ["warm and conversational", "casual and friendly", "thoughtful and descriptive", "upbeat", "polished and straightforward"];

function buildReview(seed: number) {
  const pick = <T,>(items: T[], offset = 0) => items[(seed * 7 + offset * 11) % items.length];
  const voice = pick(tones, 1);
  return `${pick(openings)}\n\nFor me, the best part of a cafe visit is [describe what you actually ordered or enjoyed]. The taste and quality were [add your honest impression], and the portion and price felt [share whether it was good value for you]. If you did not order food or drinks, replace this with what you came in for.\n\nThe atmosphere was [describe the ambience in your own words]. I also noticed [mention cleanliness or a detail that genuinely stood out]. The staff made the experience feel [describe their behaviour only if you interacted], while the service was [say how it went for you]. Even a small moment, like [add a real detail from your visit], can shape how a place feels, so include one if there is something you remember.\n\n${pick(closings, 2)}\n\n— A ${voice} suggestion to personalize`;
}

export default function Home() {
  const [review, setReview] = useState("");
  const [copied, setCopied] = useState(false);
  const [version, setVersion] = useState(0);

  const generate = useCallback(() => {
    const next = Math.floor(Math.random() * 1_000_000);
    setVersion(next);
    setReview(buildReview(next));
    setCopied(false);
  }, []);

  useEffect(() => { generate(); }, [generate]);

  const copyReview = async () => {
    try {
      await navigator.clipboard.writeText(review);
    } catch {
      const field = document.getElementById("review-text") as HTMLTextAreaElement | null;
      if (field) {
        field.focus();
        field.select();
        document.execCommand("copy");
        field.setSelectionRange(field.value.length, field.value.length);
      }
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const giveReview = () => {
    // Start the clipboard write directly in the click gesture, then leave immediately.
    try {
      if (navigator.clipboard?.writeText) {
        void navigator.clipboard.writeText(review).catch(() => undefined);
      } else {
        const field = document.getElementById("review-text") as HTMLTextAreaElement | null;
        if (field) {
          field.focus();
          field.select();
          document.execCommand("copy");
        }
      }
    } catch {
      // Redirect even when clipboard access is unavailable.
    }
    window.location.assign(destination);
  };

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Berojgar Engineer Cafe home">
          <span className="brand-mark"><Coffee size={21} strokeWidth={2.1} /></span>
          <span className="brand-copy"><strong>Berojgar Engineer Cafe</strong><span>PUNE, MAHARASHTRA</span></span>
        </a>
        <span className="header-note">A little note goes a long way</span>
      </header>

      <section className="hero" id="home">
        <div className="eyebrow"><span className="eyebrow-dot" /> YOUR VOICE MATTERS</div>
        <div className="hero-stars" aria-hidden="true"><Star /><Star /><Star /><Star /><Star /></div>
        <h1>Your experience,<br /><em>in your own words.</em></h1>
        <p className="hero-copy">Thanks for stopping by. Start with a suggestion below, then make it sound like you.</p>
      </section>

      <section className="review-card" aria-labelledby="review-heading">
        <div className="card-topline">
          <div><div className="card-kicker">A REVIEW STARTER</div><h2 id="review-heading">Make it yours</h2></div>
          <span className="version-label">DRAFT <span>·</span> {version ? "FRESH" : "READY"}</span>
        </div>
        <label className="sr-only" htmlFor="review-text">Editable review suggestion</label>
        <textarea id="review-text" className="review-input" value={review} onChange={(event) => setReview(event.target.value)} spellCheck />
        <div className="editor-footer"><span>{review.trim() ? review.trim().split(/\s+/).length : 0} words <span className="footer-separator">·</span> edit freely</span><span>✳ A starting point, not a script</span></div>
        <div className="button-row">
          <button className="button button-secondary" onClick={generate} type="button"><RefreshCw size={16} /> Another version</button>
          <button className="button button-secondary copy-button" onClick={copyReview} type="button">{copied ? <Check size={16} /> : <Clipboard size={16} />}{copied ? "Copied" : "Copy review"}</button>
        </div>
        <button className="button button-primary" onClick={giveReview} type="button"><span>Give Review</span><ArrowUpRight size={19} /></button>
        <p className="button-hint">Your review will be copied so you can paste it on the next page.</p>
      </section>

      <aside className="edit-note"><span className="note-icon">✳</span><p><strong>Keep it genuine.</strong> Replace the bracketed prompts with details from your visit, remove anything that does not fit, and share only what reflects your experience.</p></aside>
      <footer className="footer"><span>Made with care in Pune</span><span className="footer-heart">✳</span><span>Thank you for supporting local</span></footer>
    </main>
  );
}
