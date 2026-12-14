import React from "react";
import MovieCard from "./MovieCard";
import { Link } from "react-router-dom";

const MovieLists = ({ title, movies }) => {
  if (!movies?.length) return null;

  return (
    <div className="px-4 md:px-10 pt-4 md:pt-6">
      <h2 className="text-white font-semibold text-lg md:text-2xl pb-3">
        {title}
      </h2>
      <div className="flex overflow-x-auto no-scrollbar gap-3 md:gap-4 pb-2 scroll-smooth">
        {movies.map((movie) => (
          <Link
            to={`/movie/${movie.id}`}
            key={movie.id}
            className="shrink-0 focus:outline-none focus:ring-2 focus:ring-red-600 rounded-md"
          >
            <MovieCard movie={movie} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default MovieLists;
