import React from "react";
import { IMG_CDN_URL } from "../utils/constants";

const CastCard = ({ character, name, imgURL }) => {
  if (!imgURL) return null;

  return (
    <div className="w-28 sm:w-32 md:w-36 shrink-0 bg-gray-900/70 rounded-md overflow-hidden border border-white/10">
      <img
        loading="lazy"
        className="w-full aspect-[2/3] object-cover"
        src={IMG_CDN_URL + imgURL}
        alt={name || "Cast member"}
      />
      <div className="p-2">
        <p className="text-white text-xs md:text-sm font-medium line-clamp-1">
          {name}
        </p>
        {character && (
          <p className="text-gray-400 text-xs line-clamp-1 mt-0.5">
            {character}
          </p>
        )}
      </div>
    </div>
  );
};

export default CastCard;
