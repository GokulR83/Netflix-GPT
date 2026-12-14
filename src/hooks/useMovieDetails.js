import { useEffect, useState } from "react";
import { API_OPTIONS } from "../utils/constants";

const useMovieDetails = (MovieId) => {
  const [cast, setCast] = useState(null);

  useEffect(() => {
    if (!MovieId) return;
    let cancelled = false;

    const getDetails = async () => {
      try {
        const res = await fetch(`https://api.themoviedb.org/3/movie/${MovieId}/credits`, API_OPTIONS);
        if (!res.ok) return;
        const json = await res.json();
        if (!cancelled) setCast(json);
      } catch (err) {
        console.error("Failed to fetch movie cast:", err);
      }
    };

    getDetails();
    return () => {
      cancelled = true;
    };
  }, [MovieId]);

  return cast;
};

export default useMovieDetails;
