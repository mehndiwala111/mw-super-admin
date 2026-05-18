import type { ContentImage, ContentVideo } from "../types";

const img = (n: number) => `https://picsum.photos/seed/content${n}/400/400`;

export const initialContentImages: ContentImage[] = Array.from(
  { length: 47 },
  (_, i) => ({
    id: `img-${i + 1}`,
    artistId: ["a3", "a4", "a5", "a7", "a8", "a11", "a14"][i % 7],
    artistName: [
      "Ritu Verma",
      "Meera Singh",
      "Divya Shah",
      "Sneha Joshi",
      "Nisha Kapoor",
      "Tanvi Agarwal",
      "Bhavna Desai",
    ][i % 7],
    url: img(i + 1),
    uploadDate: `2026-05-${String(1 + (i % 17)).padStart(2, "0")}`,
    category: ["Bridal", "Arabic", "Rajasthani", "Party", "Karva Chauth"][
      i % 5
    ],
    priceMin: 1000 + (i % 5) * 2000,
    priceMax: 5000 + (i % 5) * 5000,
    status: i < 47 ? ("pending" as const) : ("approved" as const),
    city: ["Delhi", "Jaipur", "Ahmedabad"][i % 3],
  })
);

export const initialContentVideos: ContentVideo[] = [
  {
    id: "vid-1",
    artistId: "a3",
    artistName: "Ritu Verma",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    videoId: "dQw4w9WgXcQ",
    submittedDate: "2026-05-14",
    status: "pending",
  },
  {
    id: "vid-2",
    artistId: "a4",
    artistName: "Meera Singh",
    youtubeUrl: "https://www.youtube.com/watch?v=9bZkp7q19f0",
    videoId: "9bZkp7q19f0",
    submittedDate: "2026-05-13",
    status: "pending",
  },
  {
    id: "vid-3",
    artistId: "a8",
    artistName: "Nisha Kapoor",
    youtubeUrl: "https://www.youtube.com/watch?v=kJQP7kiw5Fk",
    videoId: "kJQP7kiw5Fk",
    submittedDate: "2026-05-10",
    status: "approved",
  },
  {
    id: "vid-4",
    artistId: "a10",
    artistName: "Aarti Meena",
    youtubeUrl: "https://www.youtube.com/watch?v=RgKAFK5djSk",
    videoId: "RgKAFK5djSk",
    submittedDate: "2026-05-08",
    status: "pending",
  },
  {
    id: "vid-5",
    artistId: "a9",
    artistName: "Isha Malhotra",
    youtubeUrl: "https://www.youtube.com/watch?v=OPf0YbXqDm0",
    videoId: "OPf0YbXqDm0",
    submittedDate: "2026-05-05",
    status: "rejected",
  },
];
