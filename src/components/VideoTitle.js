import React from "react";
import { useNavigate } from "react-router-dom";
import { infoIcon, playIcon } from "../Assets";

const VideoTitle = ({ movieId, title, description }) => {
  const navigate = useNavigate();

  const handleOpenDetails = () => {
    if (movieId) {
      navigate(`/movie/${movieId}`);
    }
  };

  return (
    <div className="w-full aspect-video pt-[18%] sm:pt-[20%] md:pt-[14%] px-6 md:px-14 absolute inset-0 z-10 text-white bg-gradient-to-r from-black via-black/65 to-transparent flex flex-col justify-center md:justify-start">
      <h1 className="font-bold text-2xl sm:text-4xl md:text-5xl max-w-2xl leading-tight drop-shadow-md">
        {title}
      </h1>
      <p className="text-sm md:text-base mt-3 md:mt-4 max-w-xl text-gray-200 hidden md:line-clamp-3">
        {description}
      </p>
      <div className="flex items-center gap-3 mt-4 md:mt-6">
        <button
          type="button"
          onClick={handleOpenDetails}
          className="bg-white text-black px-4 md:px-7 py-1.5 md:py-2.5 text-sm md:text-base rounded-md font-bold hover:bg-white/80 transition-colors flex items-center gap-2"
        >
          <img className="w-3.5 h-3.5 md:w-4 md:h-4" src={playIcon} alt="" />
          Play
        </button>
        <button
          type="button"
          onClick={handleOpenDetails}
          className="bg-gray-500/60 hover:bg-gray-500/80 text-white px-4 md:px-7 py-1.5 md:py-2.5 text-sm md:text-base rounded-md font-semibold transition-colors hidden sm:flex items-center gap-2"
        >
          <img className="w-4 h-4 md:w-5 md:h-5" src={infoIcon} alt="" />
          More Info
        </button>
      </div>
    </div>
  );
};

export default VideoTitle;
