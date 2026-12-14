import React from "react";
import useMovieDetails from "../hooks/useMovieDetails";
import CastCard from "./CastCard";

const CastDetails = ({ MovieId }) => {
  const details = useMovieDetails(MovieId);
  if (!details?.cast?.length) return null;

  return (
    <div className="px-4 md:px-10 pt-8 bg-black">
      <h2 className="text-white font-semibold text-lg md:text-2xl pb-3">
        Cast
      </h2>
      <div className="flex overflow-x-auto no-scrollbar gap-3 md:gap-4 pb-2">
        {details.cast.slice(0, 20).map((c, idx) => (
          <CastCard
            key={c.cast_id || c.id || `${c.name}-${idx}`}
            character={c.character}
            name={c.name}
            imgURL={c.profile_path}
          />
        ))}
      </div>
    </div>
  );
};

export default CastDetails;
