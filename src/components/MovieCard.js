import React from "react";
import { IMG_CDN_URL } from "../utils/constants";

const MovieCard = ({ movie }) => {
  if (!movie?.poster_path) return null;

  const rating = typeof movie.vote_average === "number"
    ? movie.vote_average.toFixed(1)
    : "N/A";

  return (
    <div className="w-32 sm:w-36 md:w-44 group transition-transform duration-200 hover:scale-105 cursor-pointer">
      <div className="relative overflow-hidden rounded-md shadow-lg bg-gray-900">
        <img
          loading="lazy"
          className="w-full aspect-[2/3] object-cover group-hover:brightness-110 transition-all"
          src={IMG_CDN_URL + movie.poster_path}
          alt={movie.title || "Movie poster"}
        />
        <span className="absolute top-2 left-0 bg-green-700/95 text-white text-xs font-semibold px-2 py-0.5 rounded-r-md shadow">
          ★ {rating}
        </span>
      </div>
      <p className="text-gray-200 text-xs md:text-sm font-medium pt-2 line-clamp-1">
        {movie.title}
      </p>
    </div>
  );
};

export default MovieCard;
