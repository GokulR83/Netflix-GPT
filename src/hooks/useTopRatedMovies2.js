import { addTopRatedMovies2 } from "../utils/moiveSlice";
import useTmdbMovieList from "./useTmdbMovieList";

const selectTopRated2 = (store) => store.movies.topRatedMovies2;

const useTopRatedMovies2 = () => {
  useTmdbMovieList("movie/top_rated?language=en-US&page=2", selectTopRated2, addTopRatedMovies2);
};

export default useTopRatedMovies2;
