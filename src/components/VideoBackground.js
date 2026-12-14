import { useSelector } from "react-redux";
import useMovieTrailer from "../hooks/useMovieTrailer";

const VideoBackground = ({ movieId }) => {
  const trailerDetails = useSelector((store) => store.movies?.movieTrailer);
  useMovieTrailer(movieId);

  return (
    <div className="w-full aspect-video bg-black overflow-hidden relative">
      {trailerDetails?.key ? (
        <iframe
          className="w-full h-full scale-[1.15] pointer-events-none"
          src={`https://www.youtube.com/embed/${trailerDetails.key}?autoplay=1&mute=1&controls=0&loop=1&playlist=${trailerDetails.key}&rel=0&modestbranding=1`}
          title="Movie Trailer"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-b from-gray-900 via-black to-black" />
      )}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </div>
  );
};

export default VideoBackground;
