import React from "react";
import MovieLists from "./MovieLists";
import { useSelector } from "react-redux";

const RowSkeleton = () => (
  <div className="px-4 md:px-10 py-4">
    <div className="h-7 w-48 bg-gray-800 rounded animate-pulse mb-4" />
    <div className="flex gap-3 overflow-hidden">
      {Array.from({ length: 7 }).map((_, idx) => (
        <div
          key={idx}
          className="w-32 md:w-44 h-48 md:h-64 bg-gray-800/80 rounded-md animate-pulse shrink-0"
        />
      ))}
    </div>
  </div>
);

const SecondaryContainer = () => {
  const movies = useSelector((store) => store.movies);

  const categories = [
    { title: "Now Playing", list: movies.nowPlayingMovies },
    { title: "Upcoming", list: movies.upComingMovies },
    { title: "Trending", list: movies.trendingMovies },
    { title: "Top Rated", list: movies.topRatedMovies },
    { title: "Critically Acclaimed", list: movies.topRatedMovies2 },
  ];

  const hasAnyMovies = categories.some((c) => c.list?.length);

  return (
    <div className="bg-black pb-12">
      <div className="relative -mt-6 sm:-mt-16 md:-mt-28 lg:-mt-40 z-20 space-y-2">
        {!hasAnyMovies ? (
          <>
            <RowSkeleton />
            <RowSkeleton />
          </>
        ) : (
          categories.map(
            ({ title, list }) =>
              list?.length > 0 && (
                <MovieLists key={title} title={title} movies={list} />
              )
          )
        )}
      </div>
    </div>
  );
};

export default SecondaryContainer;
