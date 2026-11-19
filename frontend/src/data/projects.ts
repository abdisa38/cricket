export type Project = {
  id: string;
  title: string;
  category: "Long form" | "Short form";
  image: string;
  filename: string;
  overview: string;
  duration?: string;
};

export const projects: Project[] = [
  {
    id: "1UVJodAUaUbkOXnQDeJ2baztwlm2QMX7P",
    title: "Long-form Portfolio",
    category: "Long form",
    image: "/media/long-form-01.webp",
    filename: "long-form portfolio",
    overview:
      "A complete long-form portfolio piece, edited around a clear story and a strong on-camera voice.",
    duration: "01:26",
  },
  {
    id: "1VZqFwOgFBZLh29S2t4DFpjDIhmE-VlqN",
    title: "Sell Product — Long-form Edit",
    category: "Long form",
    image: "/media/long-form-04.webp",
    filename: "sell product.mp4",
    overview:
      "A compelling product presentation edit combining dynamic pacing, visual storytelling, and clear value proposition.",
  },
  {
    id: "15RTncHf5ZvdwqMbLxT0ifxdq_9okiNK5",
    title: "Challenge — Long-form Edit",
    category: "Long form",
    image: "/media/long-form-02.webp",
    filename: "challange (2).mp4",
    overview:
      "Multiple scenes, split-screen sequences, and energetic pacing brought together in one edit.",
    duration: "00:40",
  },
  {
    id: "1fzKO4YkoydABvCWXrPxZ3Z8beI96FP26",
    title: "Lamlak — Long-form Edit",
    category: "Long form",
    image: "/media/long-form-03.webp",
    filename: "lamlak raw.mp4",
    overview:
      "An on-camera story supported by animated timelines and visual sequences that make the details clear.",
    duration: "01:20",
  },
  {
    id: "19EBuWazmoPJPc9K4Ipqpckv2GZDjXvJC",
    title: "How to Get Clients — Short-form Edit",
    category: "Short form",
    image: "/media/short-form-03.webp",
    filename: "how to get client.mp4",
    overview:
      "A high-retention vertical short-form edit built with punchy cuts, engaging captions, and scroll-stopping flow.",
  },
  {
    id: "1jEyQB47w6imsQe69Oovam7FM12tvFKRU",
    title: "After — Short-form Edit",
    category: "Short form",
    image: "/media/short-form-01.webp",
    filename: "After.mp4",
    overview: "A vertical short-form edit made for focused, engaging storytelling.",
  },
  {
    id: "18hKNjI4AHlcrwDu-jY1nFIdgHsEGwJqH",
    title: "Challenge 1 — Short-form Edit",
    category: "Short form",
    image: "/media/short-form-02.webp",
    filename: "CHALLENGE 1.mp4",
    overview: "An on-camera vertical edit that gets straight to the point.",
  },
];

export const driveUrl = (id: string) => `https://drive.google.com/file/d/${id}/view`;
