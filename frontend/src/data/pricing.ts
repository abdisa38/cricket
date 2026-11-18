// Package features and ETB rates from Amir’s 2026 price list.
export const tiers = ["Basic", "Standard", "Premium"] as const;
export type PricingTier = (typeof tiers)[number];
export type VideoFormat = "short-form" | "long-form";

export const videoFormats = {
  "short-form": {
    label: "Short-form video",
    platforms: "TikTok · Instagram Reels · YouTube Shorts",
    duration: "Up to 60 seconds",
  },
  "long-form": {
    label: "Long-form video",
    platforms: "YouTube · Podcasts · Interviews · Educational videos",
    duration: "Up to 8 minutes",
  },
} as const;

export const packageFeatures: Record<VideoFormat, Record<PricingTier, readonly string[]>> = {
  "short-form": {
    Basic: [
      "Clean cuts and trimming",
      "Basic transitions",
      "Background music",
      "Simple captions",
      "Basic color correction",
    ],
    Standard: [
      "Dynamic storytelling",
      "Animated captions",
      "B-roll integration",
      "Sound effects and sound design",
      "Smooth transitions",
      "Professional color grading",
    ],
    Premium: [
      "Advanced storytelling",
      "Custom motion graphics",
      "Advanced animations",
      "Professional sound design",
      "Visual effects",
      "Advanced color grading",
    ],
  },
  "long-form": {
    Basic: [
      "Professional cuts and trimming",
      "Basic transitions",
      "Background music",
      "Basic color correction",
      "Audio balancing",
      "Simple titles and text",
    ],
    Standard: [
      "Advanced storytelling",
      "B-roll integration",
      "Animated captions and titles",
      "Professional sound design",
      "Smooth transitions",
      "Professional color grading",
      "Basic motion graphics",
    ],
    Premium: [
      "Advanced storytelling and pacing",
      "Custom motion graphics",
      "Advanced animations",
      "Professional sound design",
      "Visual effects and compositing",
      "Advanced color grading",
      "Detailed B-roll integration",
    ],
  },
};

export const shortFormRates: Record<PricingTier, number> = {
  Basic: 500,
  Standard: 1000,
  Premium: 1500,
};

export const longFormDurations = [
  { id: "up-to-8", label: "Up to 8 min", rates: { Basic: 2500, Standard: 4000, Premium: 6000 } },
  { id: "8-12", label: "8–12 min", rates: { Basic: 3500, Standard: 5000, Premium: 7500 } },
  { id: "12-15", label: "12–15 min", rates: { Basic: 4500, Standard: 6000, Premium: 9000 } },
  { id: "15-20", label: "15–20 min", rates: { Basic: 5500, Standard: 7500, Premium: 11000 } },
  { id: "20-30", label: "20–30 min", rates: { Basic: 7000, Standard: 9500, Premium: 14000 } },
  { id: "30-45", label: "30–45 min", rates: { Basic: 9500, Standard: 12500, Premium: 18000 } },
  { id: "45-60", label: "45–60 min", rates: { Basic: 12000, Standard: 16000, Premium: 22000 } },
] as const;

// Only editing-related add-ons are shown; thumbnail design remains outside the portfolio’s scope.
export const editingAddOns = [
  { name: "Custom intro/outro", price: "800–1,500" },
  { name: "Additional aspect ratio", price: "200–300" },
  { name: "Additional subtitles", price: "300–600" },
];

export const workingConditions = [
  "50% advance payment and 50% before final delivery.",
  "Two revision rounds are included; additional revisions are charged separately.",
  "You provide the raw footage and required brand assets.",
  "Project/source files are not included unless agreed separately.",
  "Urgent delivery may incur an additional 30–50% charge.",
  "Major changes to the agreed concept or scope require a new quotation.",
  "Final price depends on raw footage volume, complexity, and deadline.",
];

export function formatRate(rate: number) {
  return rate.toLocaleString("en-US");
}

export function getPricingSelection(params: URLSearchParams) {
  const tier = tiers.find((item) => item === params.get("package"));
  const format = params.get("format");
  if (!tier || (format !== "short-form" && format !== "long-form")) return null;
  const duration = longFormDurations.find(
    (item) => item.id === (params.get("duration") ?? longFormDurations[0].id),
  );
  if (format === "long-form" && !duration) return null;
  return {
    tier,
    format,
    label: `${videoFormats[format].label} · ${tier}`,
    duration: format === "long-form" ? duration!.label : videoFormats[format].duration,
    rate: format === "long-form" ? duration!.rates[tier] : shortFormRates[tier],
  };
}
