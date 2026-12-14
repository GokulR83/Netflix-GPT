import { useEffect, useState } from "react";
import { API_OPTIONS } from "../utils/constants";

const useEntireMovie = (id) => {
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    setMovie(null);
    setError(null);

    const fetchMovieDetails = async () => {
      try {
        const res = await fetch(`https://api.themoviedb.org/3/movie/${id}`, API_OPTIONS);
        if (!res.ok) {
          throw new Error(`TMDB returned ${res.status}`);
        }
        const json = await res.json();
        if (!cancelled) setMovie(json);
      } catch (err) {
        console.error("Failed to fetch movie details:", err);
        if (!cancelled) {
          setError("Could not load movie details. Please check your connection or try again.");
        }
      }
    };

    fetchMovieDetails();
    return () => {
      cancelled = true;
    };
  }, [id]);

  return { movie, error };
};

export default useEntireMovie;
