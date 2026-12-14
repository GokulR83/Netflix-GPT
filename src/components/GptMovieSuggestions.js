import React from "react";
import { useSelector } from "react-redux";
import MovieLists from "./MovieLists";

const GptMovieSuggestions = () => {
  const { gptMovieList, gptMovieQuery, isLoading } = useSelector(
    (store) => store.gpt
  );

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto p-6 bg-black/80 text-white m-4 rounded-xl border border-white/10">
        <div className="h-7 w-64 bg-gray-800 rounded animate-pulse mx-auto mb-6" />
        <div className="flex gap-4 overflow-hidden">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="w-36 md:w-48 h-56 md:h-72 bg-gray-800 rounded-md animate-pulse shrink-0"
            />
          ))}
        </div>
      </div>
    );
  }

  if (!gptMovieQuery || !gptMovieList) return null;

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 bg-black/85 text-white m-4 rounded-xl border border-white/10">
      <h2 className="font-bold text-lg md:text-xl text-center pb-2 text-gray-100">
        Gemini AI Recommendations
      </h2>
      {gptMovieQuery.map((movie, idx) => {
        const results = gptMovieList[idx];
        if (!results || results.length === 0) return null;
        return <MovieLists key={`${movie}-${idx}`} title={movie} movies={results} />;
      })}
    </div>
  );
};

export default GptMovieSuggestions;
