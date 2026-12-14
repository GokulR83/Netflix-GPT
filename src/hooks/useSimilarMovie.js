import { useEffect } from "react";
import { API_OPTIONS } from "../utils/constants";
import { useDispatch } from "react-redux";
import { addSimilarMovies } from "../utils/moiveSlice";

const useSimilarMovie = (movieId) => {
  const dispatch = useDispatch();

  useEffect(() => {
    if (!movieId) return;
    let cancelled = false;

    const getSimilarMovies = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/${movieId}/similar?language=en-US&page=1`,
          API_OPTIONS
        );
        if (!res.ok) return;
        const json = await res.json();
        if (!cancelled && json?.results) {
          dispatch(addSimilarMovies(json.results));
        }
      } catch (err) {
        console.error("Failed to fetch similar movies:", err);
      }
    };

    getSimilarMovies();
    return () => {
      cancelled = true;
    };
  }, [movieId, dispatch]);
};

export default useSimilarMovie;
