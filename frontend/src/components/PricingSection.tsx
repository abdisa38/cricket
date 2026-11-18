import { useState } from "react";
import { Link } from "react-router";
import { Icon } from "./Icon";
import {
  editingAddOns,
  formatRate,
  longFormDurations,
  packageFeatures,
  shortFormRates,
  tiers,
  videoFormats,
  workingConditions,
  type VideoFormat,
} from "../data/pricing";
import "../pricing.css";

const descriptions = {
  Basic: "A clean, confident edit. The essentials, done well.",
  Standard: "More story, more detail, more reason to keep watching.",
  Premium: "A fully crafted edit with advanced visual treatment.",
};

export default function PricingSection() {
  const [format, setFormat] = useState<VideoFormat>("short-form");
  const [durationId, setDurationId] = useState<string>(longFormDurations[0].id);
  const duration = longFormDurations.find((item) => item.id === durationId)!;
  const rates = format === "short-form" ? shortFormRates : duration.rates;

  return (
    <section
      className="pricing-section section-space"
      id="pricing"
      aria-labelledby="pricing-heading"
    >
      <div className="container">
        <div className="section-heading centered">
          <span className="eyebrow">
            <span className="tiny-dot" /> 03 / INVEST IN YOUR STORY
          </span>
          <h2 id="pricing-heading">
            Your story. Your package<span className="cyan">.</span>
          </h2>
          <p>From the first cut to the final frame. Clear rates, in Ethiopian birr.</p>
        </div>

        <div className="pricing-format-switch" role="group" aria-label="Video pricing format">
          {(["short-form", "long-form"] as const).map((value) => (
            <button
              type="button"
              key={value}
              aria-pressed={format === value}
              onClick={() => setFormat(value)}
            >
              <Icon name={value === "short-form" ? "play" : "film"} />
              {value === "short-form" ? "Short-form" : "Long-form"}
            </button>
          ))}
        </div>
        <div className="pricing-format-context" aria-live="polite">
          <p>{videoFormats[format].platforms}</p>
          <span>
            {format === "short-form" ? "Up to 60 seconds" : "Rates scale with final video length"}
          </span>
        </div>
        {format === "long-form" && (
          <div className="pricing-duration">
            <label htmlFor="pricing-duration">Final video length</label>
            <select
              id="pricing-duration"
              value={durationId}
              onChange={(event) => setDurationId(event.target.value)}
            >
              {longFormDurations.map((item) => (
                <option value={item.id} key={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
            <span>Choose a duration to update all three rates.</span>
          </div>
        )}
        <p className="pricing-inclusions">
          <Icon name="check" /> Two revision rounds included in every package
        </p>

        <div className="pricing-grid">
          {tiers.map((tier) => {
            const search = new URLSearchParams({ package: tier, format });
            if (format === "long-form") search.set("duration", durationId);
            return (
              <article
                className={`pricing-card ${tier === "Standard" ? "featured" : ""}`}
                key={tier}
              >
                <div className="plan-top">
                  <h3>{tier}</h3>
                  {tier === "Standard" && (
                    <span className="popular-badge">
                      <Icon name="spark" /> STORY-FOCUSED
                    </span>
                  )}
                </div>
                <p className="plan-description">{descriptions[tier]}</p>
                <div className="plan-price">
                  {formatRate(rates[tier])}
                  <span>
                    ETB<small>/ video</small>
                  </span>
                </div>
                <p className="plan-duration">
                  {format === "long-form" ? duration.label : "Up to 60 seconds"}
                </p>
                <div className="plan-divider" />
                <ul>
                  {packageFeatures[format][tier].map((feature) => (
                    <li key={feature}>
                      <span className="check-circle">
                        <Icon name="check" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  className={`button ${tier === "Standard" ? "button-lime" : "button-dark"}`}
                  to={`/contact?${search}`}
                  aria-label={`Discuss ${videoFormats[format].label.toLowerCase()} ${tier} package, ${formatRate(rates[tier])} ETB`}
                >
                  Discuss {tier} <Icon name="arrow" />
                </Link>
              </article>
            );
          })}
        </div>
        <p className="pricing-quote-note">
          Package rates per finished video. Your final quote is confirmed after reviewing the
          footage, complexity, and deadline.
        </p>

        {format === "long-form" && (
          <details className="pricing-rate-table">
            <summary>
              Compare all long-form durations <Icon name="plus" />
            </summary>
            <div className="pricing-table-wrap">
              <table>
                <caption>Long-form package rates · ETB per video</caption>
                <thead>
                  <tr>
                    <th scope="col">Final length</th>
                    {tiers.map((tier) => (
                      <th scope="col" key={tier}>
                        {tier}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {longFormDurations.map((item) => (
                    <tr key={item.id} className={item.id === durationId ? "is-selected" : ""}>
                      <th scope="row">{item.label}</th>
                      {tiers.map((tier) => (
                        <td key={tier}>{formatRate(item.rates[tier])}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        )}

        <div className="pricing-details-grid">
          <div className="pricing-addons">
            <span className="eyebrow">THE FINISHING TOUCHES</span>
            <h3>A little extra, if you need it.</h3>
            <dl>
              {editingAddOns.map((item) => (
                <div key={item.name}>
                  <dt>{item.name}</dt>
                  <dd>
                    {item.price} <span>ETB</span>
                  </dd>
                </div>
              ))}
            </dl>
            <p>Optional editing add-ons, quoted alongside your project.</p>
          </div>
          <div className="pricing-conditions">
            <span className="eyebrow">BEFORE WE PRESS PLAY</span>
            <h3>How we’ll work together.</h3>
            <ul>
              {workingConditions.map((condition) => (
                <li key={condition}>
                  <Icon name="check" />
                  {condition}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="pricing-note">
          Something a little different in mind?{" "}
          <Link to="/contact">
            Let’s talk about your edit <Icon name="diagonal" />
          </Link>
        </p>
      </div>
    </section>
  );
}
