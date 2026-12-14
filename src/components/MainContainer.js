import React, { useMemo } from "react";
import VideoBackground from "./VideoBackground";
import VideoTitle from "./VideoTitle";
import { useSelector } from "react-redux";

const MainContainer = () => {
  const movies = useSelector((store) => store.movies?.nowPlayingMovies);

  const selectedMovie = useMemo(() => {
    if (!movies?.length) return null;
    const random = Math.floor(Math.random() * movies.length);
    return movies[random];
  }, [movies]);

  if (!selectedMovie) {
    return (
      <div className="w-full aspect-video max-h-[85vh] bg-gradient-to-b from-gray-900 to-black animate-pulse flex items-center px-8 md:px-16">
        <div className="space-y-4 max-w-xl w-full">
          <div className="h-10 md:h-14 bg-gray-800 rounded w-3/4" />
          <div className="h-4 bg-gray-800 rounded w-full" />
          <div className="h-4 bg-gray-800 rounded w-5/6" />
          <div className="flex gap-3 pt-2">
            <div className="h-10 w-28 bg-gray-700 rounded-lg" />
            <div className="h-10 w-32 bg-gray-800 rounded-lg" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full overflow-hidden bg-black pt-14 md:pt-0">
      <VideoTitle
        movieId={selectedMovie.id}
        title={selectedMovie.title}
        description={selectedMovie.overview}
      />
      <VideoBackground movieId={selectedMovie.id} />
    </div>
  );
};

export default MainContainer;
