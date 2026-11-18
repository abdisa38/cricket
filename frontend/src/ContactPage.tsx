import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router";
import { Icon } from "./components/Icon";
import { SocialLinks } from "./components/SocialLinks";
import { contactDetails } from "./data/contact";
import { formatRate, getPricingSelection } from "./data/pricing";
import "./contact.css";

export default function ContactPage() {
  const [params, setParams] = useSearchParams();
  const selection = getPricingSelection(params);
  const selectedPackage = selection?.label ?? "";
  const requestedFormat = params.get("format");
  const legacyService = params.get("package");
  const [format, setFormat] = useState("Short-form video");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [timeline, setTimeline] = useState("Flexible / let’s discuss");
  const [message, setMessage] = useState("");
  const [feedback, setFeedback] = useState("");
  const [manualCopy, setManualCopy] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    setFormat(
      requestedFormat === "both"
        ? "Long-form & short-form videos"
        : requestedFormat === "long-form" || legacyService === "Long Form Video"
          ? "Long-form video"
          : "Short-form video",
    );
    setFeedback("");
    setManualCopy(false);
  }, [selectedPackage, requestedFormat, legacyService]);

  const brief = [
    "Video editing inquiry for Amir Dedefo",
    `From: ${name.trim()}`,
    `Reply to: ${email.trim()}`,
    `Format: ${format}`,
    `Timeline: ${timeline}`,
    ...(selection
      ? [
          `Selected package: ${selection.label}`,
          `Final video length: ${selection.duration}`,
          `Package rate: ${formatRate(selection.rate)} ETB per video`,
          "Final quote subject to footage volume, complexity, and deadline.",
        ]
      : []),
    "",
    message.trim(),
  ].join("\n");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const action = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    if (action?.value === "email" && contactDetails.email) {
      window.location.href = `mailto:${contactDetails.email}?subject=${encodeURIComponent(`Video editing project — ${name.trim()}`)}&body=${encodeURIComponent(brief)}`;
      setFeedback(
        "Your email app will open with your project details. Press Send there to send your inquiry.",
      );
      return;
    }
    try {
      await navigator.clipboard.writeText(brief);
      setManualCopy(false);
      setFeedback("Your project brief is copied and ready to share with Amir.");
    } catch {
      setManualCopy(true);
      setFeedback("Select and copy the prepared brief below.");
    }
  }

  return (
    <section className="contact-page" aria-labelledby="contact-heading">
      <div className="contact-page-glow" />
      <div className="container">
        <Link className="contact-back" to="/#home">
          <Icon name="arrow" /> Back to the portfolio
        </Link>
        <div className="contact-page-heading">
          <span className="eyebrow">
            <span className="tiny-dot" /> CONTACT / YOUR NEXT GREAT EDIT
          </span>
          <h1 id="contact-heading" tabIndex={-1}>
            Let’s make
            <br />
            <span>something move.</span>
          </h1>
          <p>
            A long story. A short idea. A fresh perspective.
            <br />
            Tell me what you have in mind, and let’s bring it to life.
          </p>
        </div>
        <div className="contact-page-grid">
          <div className="contact-connections">
            <span className="availability">
              <i /> OPEN FOR LONG-FORM & SHORT-FORM PROJECTS
            </span>
            <h2>
              Good stories start
              <br />
              with a conversation.
            </h2>
            <p>
              Have footage ready, or just the beginning of an idea? Share your vision, your
              references, and the result you’re looking for.
            </p>
            {contactDetails.email && (
              <a className="contact-email" href={`mailto:${contactDetails.email}`}>
                <span className="social-profile-icon">
                  <Icon name="mail" />
                </span>
                <span>
                  <small>DROP ME A LINE</small>
                  <strong>{contactDetails.email}</strong>
                </span>
                <Icon name="diagonal" />
              </a>
            )}
            <SocialLinks />
            <p className="contact-social-note">
              Send me a message on Instagram or TikTok. You can prepare and copy your project brief
              here, then paste it into our conversation.
            </p>
            <div className="contact-worldwide">
              <Icon name="globe" />
              <span>
                BASED IN ETHIOPIA
                <br />
                <strong>Working with stories everywhere.</strong>
              </span>
            </div>
            <div className="contact-portrait-strip">
              <img
                src="/media/amir-dedefo-portrait.webp"
                alt="Amir Dedefo, video editor"
                loading="lazy"
              />
              <div>
                <strong>Amir Dedefo</strong>
                <span>Your story. My next timeline.</span>
              </div>
              <Icon name="spark" />
            </div>
          </div>
          <div className="contact-form-card">
            <div className="contact-form-intro">
              <span className="eyebrow">01 / THE PROJECT BRIEF</span>
              <h2>What are we creating?</h2>
              <p>A few details help me understand your story.</p>
            </div>
            {selection && (
              <div className="selected-package">
                <Icon name="check" />
                <span>
                  <strong>{selection.label}</strong>
                  <small>
                    {selection.duration} · {formatRate(selection.rate)} ETB / video
                  </small>
                  <small>Final quote confirmed after footage review.</small>
                </span>
                <Link to="/contact" aria-label="Clear selected package">
                  <Icon name="close" />
                </Link>
              </div>
            )}
            <form
              ref={formRef}
              className="contact-form"
              onSubmit={handleSubmit}
              onChange={() => setFeedback("")}
            >
              <div className="contact-form-row">
                <label htmlFor="contact-name">
                  Your name <span>*</span>
                  <input
                    id="contact-name"
                    autoComplete="name"
                    name="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                    maxLength={100}
                    placeholder="Your name"
                  />
                </label>
                <label htmlFor="contact-email">
                  Email address <span>*</span>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    name="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                    maxLength={200}
                    placeholder="you@example.com"
                  />
                </label>
              </div>
              <div className="contact-form-row">
                <label htmlFor="contact-format">
                  Video format
                  <select
                    id="contact-format"
                    name="format"
                    value={format}
                    onChange={(event) => {
                      const next = event.target.value;
                      setFormat(next);
                      setParams(
                        {
                          format:
                            next === "Long-form video"
                              ? "long-form"
                              : next === "Short-form video"
                                ? "short-form"
                                : "both",
                        },
                        { replace: true, preventScrollReset: true },
                      );
                    }}
                  >
                    <option>Short-form video</option>
                    <option>Long-form video</option>
                    <option>Long-form & short-form videos</option>
                  </select>
                </label>
                <label htmlFor="contact-timeline">
                  Your timeline
                  <select
                    id="contact-timeline"
                    name="timeline"
                    value={timeline}
                    onChange={(event) => setTimeline(event.target.value)}
                  >
                    <option>Flexible / let’s discuss</option>
                    <option>Within a week</option>
                    <option>Within 2–4 weeks</option>
                    <option>Ongoing collaboration</option>
                  </select>
                </label>
              </div>
              <label htmlFor="contact-message">
                Tell me about your project <span>*</span>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  minLength={10}
                  maxLength={5000}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="The idea, the audience, target length, footage you have, and any edits you love…"
                />
              </label>
              <button
                className="button button-lime contact-submit"
                type="submit"
                name="intent"
                value={contactDetails.email ? "email" : "copy"}
              >
                {contactDetails.email ? "Let’s start the conversation" : "Copy your project brief"}
                <Icon name={contactDetails.email ? "diagonal" : "copy"} />
              </button>
              {contactDetails.email && (
                <button className="contact-copy-button" type="submit" name="intent" value="copy">
                  <Icon name="copy" /> Just copy the brief instead
                </button>
              )}
              <p className="contact-form-note">
                {contactDetails.email
                  ? "Opens your email app. Your message is only sent when you send it there."
                  : "Prepare a brief to share. Nothing is sent or stored on this website."}
              </p>
              <p className="contact-form-feedback" role="status">
                {feedback}
              </p>
              {manualCopy && (
                <textarea
                  className="manual-brief"
                  aria-label="Prepared project brief"
                  readOnly
                  value={brief}
                  onFocus={(event) => event.currentTarget.select()}
                />
              )}
            </form>
          </div>
        </div>
        <div className="contact-page-bottom">
          <span>GREAT WORK IS A COLLABORATION.</span>
          <Link to="/#work">
            See what we could create <Icon name="arrow" />
          </Link>
        </div>
      </div>
    </section>
  );
}
