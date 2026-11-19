import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import ContactPage from "./ContactPage";
import { Icon } from "./components/Icon";
import { SocialLinks } from "./components/SocialLinks";
import VideoModal from "./components/VideoModal";
import PricingSection from "./components/PricingSection";
import { projects, type Project } from "./data/projects";

const navItems = [
  ["Work", "work"],
  ["Services", "services"],
  ["Home", "home"],
  ["Pricing", "pricing"],
  ["FAQ", "faq"],
  ["Contact", "contact"],
];

const services = [
  
  {
    title: "Long Form Video",
    number: "02",
    tag: "YOUTUBE / PODCASTS / STORIES",
    text: "From the first hook to the final frame. Thoughtful edits, seamless transitions, and immersive sound that keep your audience watching.",
  },
  {
    title: "Short Form Video",
    number: "01",
    tag: "REELS / TIKTOK / SHORTS",
    text: "Bite-sized, high-impact edits made to stop the scroll. Engaging storytelling, dynamic captions, and precise pacing that pack a punch within seconds.",
  },
];

const skillRows = [
  ["Video Editing", "Storytelling", "Pacing", "Seamless Transitions"],
  ["Color Correction", "Color Grading", "Sound Design", "Audio Mixing"],
  ["Motion Graphics", "Dynamic Captions", "Long-form Editing", "Short-form Editing"],
];

const faqs = [
  {
    question: "I have a great video idea, but I’m not sure how to get started. Can you help?",
    answer:
      "Absolutely. We’ll start with a free discovery conversation about your idea, audience, and goals. From there, I can help shape your concept, plan the story, and guide you on the footage we need.",
  },
  {
    question: "How can editing make my video more engaging?",
    answer:
      "It’s all about the right hook, pacing, and emotion. I combine purposeful cuts, clear captions, music, sound design, and color to hold attention and make your story feel effortless.",
  },
  {
    question: "Do you offer any special effects or motion graphics?",
    answer:
      "Yes. Animated text, custom transitions, tracking, and motion graphics can all be part of your edit. We’ll choose effects that support your story rather than distract from it.",
  },
  {
    question: "What if I need edits for different platforms (YouTube vs. Instagram)?",
    answer:
      "No problem! I tailor your video content to optimize engagement on each platform, ensuring it looks and performs its best. This includes the right aspect ratio, duration, captions, and pacing.",
  },
  {
    question: "Do you edit both long-form and short-form videos?",
    answer:
      "Yes. My services focus on long-form videos, including YouTube content, podcasts, and stories, and short-form videos for Reels, TikTok, and Shorts. Each edit is paced and formatted for its audience.",
  },
  {
    question: "How much creative control do I have over the editing process?",
    answer:
      "Your vision comes first. Share your references, brand guidelines, and ideas before we begin. You’ll be able to review a draft and give feedback so the finished edit feels unmistakably yours.",
  },
  {
    question: "What should I prepare before starting an edit?",
    answer:
      "Prepare your raw footage, the format and length you need, your deadline, and any style references. Use the project brief tool to organize these details and copy a brief that’s ready to share with me.",
  },
];

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const isContactPage = location.pathname === "/contact";
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [filter, setFilter] = useState("All edits");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [modal, setModal] = useState<Project | null>(null);
  const previousLocation = useRef(location);

  useEffect(() => {
    const previous = previousLocation.current;
    previousLocation.current = location;
    const queryOnlyChange =
      previous.pathname === location.pathname &&
      previous.hash === location.hash &&
      previous.search !== location.search;
    setMenuOpen(false);
    setModal(null);
    document.title = isContactPage
      ? "Contact Amir Dedefo — Let’s Create Your Next Edit"
      : "Amir Dedefo — Long-form & Short-form Video Editor";
    // Updating a contact-brief selection must not move focus or scroll away from the form.
    if (queryOnlyChange) return;
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (cancelled) return;
      const target = location.hash ? document.getElementById(location.hash.slice(1)) : null;
      if (target) target.scrollIntoView({ behavior: "instant", block: "start" });
      else {
        window.scrollTo({ top: 0, behavior: "instant" });
        document.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true });
      }
    });
    return () => {
      cancelled = true;
    };
  }, [location.key, location.pathname, location.hash, location.search, isContactPage]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActiveSection(entry.target.id);
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 },
    );
    document.querySelectorAll("section[id]").forEach((section) => observer.observe(section));
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 901px)");
    const closeOnDesktop = () => {
      if (media.matches) setMenuOpen(false);
    };
    media.addEventListener("change", closeOnDesktop);
    return () => media.removeEventListener("change", closeOnDesktop);
  }, []);

  const contact = (plan?: string) =>
    navigate({
      pathname: "/contact",
      search: plan ? `?package=${encodeURIComponent(plan)}` : "",
    });

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header
        className={`site-header ${scrolled || menuOpen || isContactPage ? "is-scrolled" : ""}`}
      >
        <div className="header-inner">
          <Link
            to="/#home"
            className="wordmark"
            onClick={() => setMenuOpen(false)}
            aria-label="Amir Dedefo home"
          >
            <span className="wordmark-logo">
              <Icon name="logo" />
            </span>
            <span className="wordmark-text">Amir Dedefo</span>
          </Link>
          <nav
            className={`main-nav ${menuOpen ? "is-open" : ""}`}
            id="main-navigation"
            aria-label="Main navigation"
          >
            {navItems.map(([label, id]) => (
              <Link
                className={
                  (id === "contact" ? isContactPage : !isContactPage && activeSection === id)
                    ? "is-active"
                    : ""
                }
                aria-current={
                  (id === "contact" ? isContactPage : !isContactPage && activeSection === id)
                    ? isContactPage
                      ? "page"
                      : "location"
                    : undefined
                }
                key={id}
                to={id === "contact" ? "/contact" : `/#${id}`}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
            <button
              className="mobile-social"
              onClick={() => {
                setMenuOpen(false);
                contact();
              }}
            >
              Let’s work together <Icon name="diagonal" />
            </button>
          </nav>
          <button className="header-social" onClick={() => contact()}>
            Let’s talk <Icon name="diagonal" />
          </button>
          <button
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>
        </div>
      </header>

      <main id="main">
        {isContactPage ? (
          <ContactPage />
        ) : (
          <>
            <section className="hero" id="home" aria-labelledby="hero-heading">
              <div className="hero-glow hero-glow-one" />
              <div className="hero-glow hero-glow-two" />
              <div className="light-beam beam-one" />
              <div className="light-beam beam-two" />
              <div className="hero-portrait">
                <img
                  src="/media/amir-dedefo-portrait.jpg"
                  alt="Amir Dedefo, long-form and short-form video editor, wearing headphones against a teal-lit background"
                  fetchPriority="high"
                />
              </div>
              <div className="hero-shade" />
              <div className="container hero-inner">
                <div className="hero-content">
                  <span className="availability">
                    <i /> AVAILABLE FOR FREELANCE WORK
                  </span>
                  <h1 id="hero-heading" tabIndex={-1}>
                    Amir Dedefo
                    <span>
                      Video Editor<span className="title-period">.</span>
                    </span>
                  </h1>
                  <p className="hero-role">
                    Long-form <span>&</span> Short-form Video Editing
                  </p>
                  <div className="hero-description">
                    <strong>Video Editor & Visual Storyteller</strong>
                    <p>
                      I turn raw footage into stories worth watching. From immersive long-form
                      videos to scroll-stopping short-form edits — thoughtful cuts, seamless
                      transitions, color, and sound that make every frame count.
                    </p>
                  </div>
                  <div className="hero-actions">
                    <button className="button button-lime" onClick={() => contact()}>
                      Let’s work together <Icon name="arrow" />
                    </button>
                    <a href="#work" className="button button-outline">
                      <Icon name="play" /> See portfolio
                    </a>
                  </div>
                </div>
                <div className="hero-bottom">
                  <a href="#work" className="scroll-link">
                    <span className="scroll-line" /> SCROLL TO EXPLORE
                  </a>
                  <span className="hero-location">
                    BASED IN ETHIOPIA <span>·</span> CREATING EVERYWHERE
                  </span>
                  <span className="hero-coordinate">09°01′ N &nbsp; 38°45′ E</span>
                </div>
              </div>
              <div className="portrait-label">
                <span className="portrait-label-line" />
                <span>CREATIVITY, FRAME BY FRAME.</span>
              </div>
            </section>

            <section
              className="work-section section-space"
              id="work"
              aria-labelledby="work-heading"
            >
              <div className="container">
                <div className="section-heading centered">
                  <span className="eyebrow">
                    <span className="tiny-dot" /> 01 / SELECTED WORK
                  </span>
                  <h2 id="work-heading">
                    My Recent Edits<span className="cyan">.</span>
                  </h2>
                  <p>
                    A little storytelling. A lot of intention.
                    <br />
                    Explore the ideas I bring to life, one frame at a time.
                  </p>
                </div>
                <button
                  className="showreel"
                  onClick={() => setModal(projects[0])}
                  aria-label="Play Amir Dedefo’s featured long-form portfolio"
                >
                  <img className="featured-cover" src={projects[0].image} alt="" loading="lazy" />
                  <span className="reel-top">
                    <span>
                      <i /> AMIR DEDEFO / SELECTED WORK
                    </span>
                    <span>FEATURED LONG-FORM EDIT</span>
                  </span>
                  <span className="reel-play">
                    <Icon name="play" />
                  </span>
                  <span className="reel-play-label">WATCH THE FULL EDIT</span>
                  <span className="reel-bottom">
                    A story, thoughtfully told.
                    <br />
                    <strong>Long-form Portfolio</strong>
                    <Icon name="diagonal" />
                  </span>
                </button>
                <div className="work-grid-top">
                  <h3>
                    Long stories. <span>Short cuts.</span>
                  </h3>
                  <div className="work-filters" role="group" aria-label="Filter projects">
                    {["All edits", "Long form", "Short form"].map((category) => (
                      <button
                        key={category}
                        className={filter === category ? "is-selected" : ""}
                        onClick={() => setFilter(category)}
                        aria-pressed={filter === category}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>
                {(["Long form", "Short form"] as const)
                  .filter((category) => filter === "All edits" || filter === category)
                  .map((category) => (
                    <div className="project-group" key={category}>
                      <div className="project-group-heading">
                        <h3>
                          {category === "Long form" ? "Long-form videos" : "Short-form videos"}
                        </h3>
                        <span>
                          {category === "Long form"
                            ? `0${projects.filter((p) => p.category === "Long form").length} FILMS / THE FULL STORY`
                            : `0${projects.filter((p) => p.category === "Short form").length} EDITS / STRAIGHT TO THE POINT`}
                        </span>
                      </div>
                      <div
                        className={`project-grid ${category === "Short form" ? "is-short-form" : "is-long-form"}`}
                      >
                        {projects
                          .filter((project) => project.category === category)
                          .map((project, index) => (
                            <button
                              key={project.id}
                              className={`project-card project-tone-${index % 3}`}
                              onClick={() => setModal(project)}
                              aria-label={`Play ${project.title}`}
                            >
                              <div className="project-image">
                                <img
                                  src={project.image}
                                  alt={`Video cover for ${project.title}`}
                                  loading="lazy"
                                />
                                <div className="project-image-shade" />
                                <span className="project-category">{project.category}</span>
                                <span className="project-play">
                                  <Icon name="play" />
                                </span>
                                <span className="project-duration">
                                  {project.duration ?? "WATCH EDIT"} <Icon name="arrow" />
                                </span>
                              </div>
                              <div className="project-caption">
                                <h4>{project.title}</h4>
                                <Icon name="diagonal" />
                              </div>
                              <p className="project-overview">{project.overview}</p>
                            </button>
                          ))}
                      </div>
                    </div>
                  ))}
                <p className="work-note">
                  Real edits. Long-form stories and short-form impact.{" "}
                  <button onClick={() => contact()}>
                    Your story could be next <Icon name="arrow" />
                  </button>
                </p>
              </div>
            </section>

            <section
              className="services-section section-space"
              id="services"
              aria-labelledby="services-heading"
            >
              <div className="container services-layout">
                <div className="services-intro">
                  <span className="eyebrow">
                    <span className="tiny-dot" /> 02 / THE CREATIVE TOOLKIT
                  </span>
                  <h2 id="services-heading">
                    What I can
                    <br />
                    do for <span className="cyan">you.</span>
                  </h2>
                  <p>
                    From a raw idea to the final export.
                    <br />I help creators and brands turn their vision into content that connects.
                  </p>
                  <button className="button button-lime" onClick={() => contact()}>
                    Let’s bring it to life <Icon name="arrow" />
                  </button>
                  <div className="services-footnote">
                    <Icon name="spark" />
                    <span>
                      YOUR VISION.
                      <br />A FRESH PERSPECTIVE.
                    </span>
                  </div>
                </div>
                <div className="service-cards">
                  {services.map((service) => (
                    <article className="service-card" key={service.number}>
                      <div className="service-card-top">
                        <span>{service.number} /</span>
                        <Icon name="film" />
                      </div>
                      <div>
                        <span className="service-tag">{service.tag}</span>
                        <h3>{service.title}</h3>
                        <p>{service.text}</p>
                      </div>
                      <button className="service-link" onClick={() => contact(service.title)}>
                        Let’s create <Icon name="diagonal" />
                      </button>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            <section className="skills-section" aria-labelledby="skills-heading">
              <div className="container">
                <div className="section-heading centered">
                  <span className="eyebrow">THE DETAILS MAKE THE DIFFERENCE</span>
                  <h2 id="skills-heading">
                    Skills<span className="cyan">.</span>
                  </h2>
                  <p>
                    Each skill is a brushstroke in the bigger picture.
                    <br />A blend of storytelling, craft, and a little creative instinct.
                  </p>
                </div>
              </div>
              <div className="skill-marquees">
                {skillRows.map((row, rowIndex) => (
                  <div className={`skill-row skill-row-${rowIndex}`} key={rowIndex}>
                    <div className="skill-track">
                      {[0, 1].map((copy) => (
                        <div
                          className="skill-group"
                          key={copy}
                          aria-hidden={copy === 1 ? true : undefined}
                        >
                          {row.map((skill) => (
                            <span key={skill}>
                              {skill}
                              <Icon name="spark" />
                            </span>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <PricingSection />

            <section className="faq-section section-space" id="faq" aria-labelledby="faq-heading">
              <div className="container">
                <div className="section-heading centered">
                  <span className="eyebrow">
                    <span className="tiny-dot" /> A FEW THINGS YOU MIGHT BE WONDERING
                  </span>
                  <h2 id="faq-heading">
                    Frequently Asked Questions<span className="cyan">.</span>
                  </h2>
                </div>
                <div className="faq-layout">
                  <div className="faq-list">
                    {faqs.map((faq, index) => (
                      <div
                        className={`faq-item ${openFaq === index ? "is-open" : ""}`}
                        key={faq.question}
                      >
                        <h3>
                          <button
                            aria-expanded={openFaq === index}
                            aria-controls={`faq-answer-${index}`}
                            onClick={() => setOpenFaq(openFaq === index ? null : index)}
                          >
                            {faq.question}
                            <Icon name="plus" />
                          </button>
                        </h3>
                        <div
                          className="faq-answer"
                          id={`faq-answer-${index}`}
                          inert={openFaq !== index}
                        >
                          <div>
                            <p>{faq.answer}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <aside className="discovery-card">
                    <Icon name="spark" />
                    <span className="eyebrow">GREAT WORK STARTS WITH A CONVERSATION</span>
                    <h3>
                      Have an idea?
                      <br />
                      Let’s talk it through.
                    </h3>
                    <p>Have an idea or footage ready? Let’s talk about your next edit.</p>
                    <button className="button button-dark" onClick={() => contact()}>
                      Get in touch <Icon name="diagonal" />
                    </button>
                    <span className="discovery-note">
                      <i /> YOUR NEXT GREAT EDIT STARTS HERE
                    </span>
                  </aside>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <div>
              <Link className="wordmark" to="/#home">
                <span className="wordmark-logo">
                  <Icon name="logo" />
                </span>
                <span className="wordmark-text">Amir Dedefo</span>
              </Link>
              <p>
                Turning moments into stories.
                <br />
                And stories into something that stays.
              </p>
              <Link className="footer-work-link" to="/#work">
                Explore my work <Icon name="diagonal" />
              </Link>
              <SocialLinks compact />
            </div>
            <div className="footer-invitation">
              <span className="eyebrow">SOMETHING GOOD IS ONE CONVERSATION AWAY</span>
              <button onClick={() => contact()}>
                Let’s create.
                <Icon name="diagonal" />
              </button>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Amir Dedefo. All rights reserved.</span>
            <span>MADE WITH INTENTION. EDITED WITH PASSION.</span>
            <Link to="/#home">
              Back to top <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </footer>
      {modal && <VideoModal key={modal.id} project={modal} onClose={() => setModal(null)} />}
    </>
  );
}
