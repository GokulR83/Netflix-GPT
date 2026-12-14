import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { API_OPTIONS } from "../utils/constants";
import { setTmdbError } from "../utils/moiveSlice";

const useTmdbMovieList = (endpoint, selector, actionCreator) => {
  const dispatch = useDispatch();
  const existing = useSelector(selector);
  const tmdbError = useSelector((store) => store.movies.tmdbError);

  useEffect(() => {
    if (existing || tmdbError) return;
    let cancelled = false;

    const fetchList = async () => {
      try {
        const res = await fetch(`https://api.themoviedb.org/3/${endpoint}`, API_OPTIONS);
        if (!res.ok) {
          throw new Error(`TMDB returned ${res.status}`);
        }
        const json = await res.json();
        if (!cancelled && json?.results) {
          dispatch(actionCreator(json.results));
        }
      } catch (err) {
        console.error(`Failed to fetch ${endpoint}:`, err);
        if (!cancelled) {
          dispatch(
            setTmdbError(
              "Unable to reach TMDB (api.themoviedb.org). Your network/ISP may be blocking TMDB or the connection timed out."
            )
          );
        }
      }
    };

    fetchList();
    return () => {
      cancelled = true;
    };
  }, [endpoint, existing, tmdbError, dispatch, actionCreator]);
};

export default useTmdbMovieList;
