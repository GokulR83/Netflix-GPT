import { addTopRatedMovies } from "../utils/moiveSlice";
import useTmdbMovieList from "./useTmdbMovieList";

const selectTopRated = (store) => store.movies.topRatedMovies;

const useTopRatedMovies = () => {
  useTmdbMovieList("movie/top_rated?language=en-US&page=1", selectTopRated, addTopRatedMovies);
};

export default useTopRatedMovies;
