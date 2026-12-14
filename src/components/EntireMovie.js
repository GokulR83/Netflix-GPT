import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import useEntireMovie from "../hooks/useEntireMovie";
import MovieDetails from "./MovieDetails";
import CastDetails from "./CastDetails";
import MovieLists from "./MovieLists";
import useSimilarMovie from "../hooks/useSimilarMovie";
import { useSelector } from "react-redux";
import useRecommendedMovie from "../hooks/useRecommendedMovie";
import { BG_URL } from "../utils/constants";

const EntireMovie = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { movie, error } = useEntireMovie(id);
  useSimilarMovie(id);
  useRecommendedMovie(id);

  const similarMovies = useSelector((store) => store.movies.similarMovies);
  const recommendedMovies = useSelector(
    (store) => store.movies.recommendedMovie
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  if (error) {
    return (
      <div className="relative min-h-screen bg-black text-white overflow-hidden">
        <div className="absolute inset-0">
          <img src={BG_URL} alt="" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/80" />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-14 pt-40">
          <span className="inline-block text-xs font-bold tracking-widest uppercase text-red-500 mb-3">
            Title Unavailable
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold max-w-xl leading-tight">
            We couldn&apos;t load this title
          </h1>
          <p className="mt-4 text-sm md:text-base text-gray-300 max-w-lg">
            {error}
          </p>
          <div className="mt-7 flex gap-3">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="px-6 py-2.5 bg-white hover:bg-white/85 text-black font-bold rounded-md text-sm md:text-base transition-colors"
            >
              ← Back to Browse
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-black pt-24 px-6 md:px-14 animate-pulse">
        <div className="flex flex-col md:flex-row gap-8 max-w-6xl mx-auto">
          <div className="w-full md:w-1/2 aspect-video bg-gray-800 rounded-xl" />
          <div className="w-full md:w-1/2 space-y-4">
            <div className="h-8 bg-gray-800 rounded w-3/4" />
            <div className="h-4 bg-gray-800 rounded w-full" />
            <div className="h-4 bg-gray-800 rounded w-5/6" />
            <div className="h-10 bg-gray-700 rounded w-32 mt-4" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black pb-14">
      <MovieDetails movie={movie} />
      <CastDetails MovieId={id} />
      {similarMovies?.length > 0 && (
        <MovieLists title="Similar Movies" movies={similarMovies} />
      )}
      {recommendedMovies?.length > 0 && (
        <MovieLists title="Recommended Movies" movies={recommendedMovies} />
      )}
    </div>
  );
};

export default EntireMovie;
