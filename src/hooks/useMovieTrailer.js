import { useDispatch } from "react-redux";
import { API_OPTIONS } from "../utils/constants";
import { addTrailer } from "../utils/moiveSlice";
import { useEffect } from "react";

const useMovieTrailer = (movieId) => {
  const dispatch = useDispatch();

  useEffect(() => {
    if (!movieId) return;
    let isCancelled = false;

    const getMovieVideos = async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/movie/${movieId}/videos?language=en-US`,
          API_OPTIONS
        );
        if (!res.ok) return;
        const json = await res.json();
        if (isCancelled || !json.results?.length) return;

        const filterData = json.results.filter(
          (video) => video.type === "Trailer" && video.site === "YouTube"
        );
        const trailer = filterData.length ? filterData[0] : json.results[0];
        dispatch(addTrailer(trailer));
      } catch (err) {
        console.error("Failed to load movie trailer:", err);
      }
    };

    getMovieVideos();
    return () => {
      isCancelled = true;
    };
  }, [movieId, dispatch]);
};

export default useMovieTrailer;
