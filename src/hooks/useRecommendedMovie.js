import { useEffect } from "react";
import { API_OPTIONS } from "../utils/constants";
import { useDispatch } from "react-redux";
import { addRecommendedMovies } from "../utils/moiveSlice";

const useRecommendedMovie = (movieId) => {
  const dispatch = useDispatch();

  useEffect(() => {
    if (!movieId) return;
    let cancelled = false;

    const getRecommendedMovie = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/${movieId}/recommendations?language=en-US&page=1`,
          API_OPTIONS
        );
        if (!res.ok) return;
        const json = await res.json();
        if (!cancelled && json?.results) {
          dispatch(addRecommendedMovies(json.results));
        }
      } catch (err) {
        console.error("Failed to fetch recommended movies:", err);
      }
    };

    getRecommendedMovie();
    return () => {
      cancelled = true;
    };
  }, [movieId, dispatch]);
};

export default useRecommendedMovie;
