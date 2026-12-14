import React from "react";
import { useNavigate } from "react-router-dom";
import { playIcon } from "../Assets";
import { DEFAULT_BG_POSTER, IMG_CDN_URL } from "../utils/constants";

const MovieDetails = ({ movie }) => {
  const navigate = useNavigate();

  const posterSrc = movie?.backdrop_path
    ? IMG_CDN_URL + movie.backdrop_path
    : movie?.poster_path
    ? IMG_CDN_URL + movie.poster_path
    : DEFAULT_BG_POSTER;

  const rating =
    typeof movie.vote_average === "number"
      ? movie.vote_average.toFixed(1)
      : "N/A";

  const formattedRevenue =
    typeof movie.revenue === "number" && movie.revenue > 0
      ? `$${Intl.NumberFormat("en", { notation: "compact" }).format(
          movie.revenue
        )}`
      : null;

  return (
    <div className="pt-20 md:pt-24 px-4 md:px-12 w-full bg-black text-white">
      <div className="max-w-6xl mx-auto">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="mb-5 text-sm text-gray-300 hover:text-white flex items-center gap-1.5 transition-colors"
        >
          ← Back to Browse
        </button>

        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="w-full md:w-1/2 rounded-xl overflow-hidden shadow-2xl border border-white/10 bg-gray-900">
            <img
              className="w-full aspect-video object-cover"
              src={posterSrc}
              alt={movie.title || "Movie Poster"}
            />
          </div>

          <div className="w-full md:w-1/2 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-green-600 px-3 py-1 rounded-md text-xs md:text-sm font-semibold">
                Rating ★ {rating}
              </span>
              {formattedRevenue && (
                <span className="bg-pink-600 px-3 py-1 rounded-md text-xs md:text-sm font-semibold">
                  Revenue {formattedRevenue}
                </span>
              )}
              {movie.release_date && (
                <span className="bg-gray-800 px-3 py-1 rounded-md text-xs md:text-sm text-gray-200">
                  {movie.release_date.slice(0, 4)}
                </span>
              )}
            </div>

            <h1 className="text-2xl md:text-4xl font-bold">{movie.title}</h1>

            {movie.tagline && (
              <p className="text-sm italic text-gray-400">"{movie.tagline}"</p>
            )}

            <p className="text-sm md:text-base text-gray-300 leading-relaxed">
              {movie.overview || "No overview available."}
            </p>

            {movie.homepage && (
              <div className="pt-2">
                <a
                  href={movie.homepage}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-black px-6 py-2.5 text-sm md:text-base rounded-md font-bold hover:bg-white/85 transition-colors"
                >
                  <img className="w-4 h-4" src={playIcon} alt="" />
                  Official Site
                </a>
              </div>
            )}

            {movie.genres?.length > 0 && (
              <div className="flex gap-2 pt-2 flex-wrap">
                {movie.genres.map((genre) => (
                  <span
                    className="bg-red-600/90 px-3 py-1 rounded-md text-xs md:text-sm font-medium"
                    key={genre.id}
                  >
                    {genre.name}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
