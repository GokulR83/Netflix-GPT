export const DEFAULT_USER_ICON =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRRKNdKRIgbcMkyGq1cQeq40IA-IQS-FDWnTQ&s";

const TMDB_TOKEN = process.env.REACT_APP_TMDB_TOKEN || "";

export const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${TMDB_TOKEN}`,
  },
};

export const IMG_CDN_URL = "https://image.tmdb.org/t/p/w500";
export const BACKDROP_CDN_URL = "https://image.tmdb.org/t/p/original";

export const BG_URL =
  "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1920&q=80";

export const GEMINI_API_KEY = process.env.REACT_APP_GEMINI_API_KEY || "";

export const DEFAULT_BG_POSTER =
  "https://www.reelviews.net/resources/img/default_poster.jpg";
