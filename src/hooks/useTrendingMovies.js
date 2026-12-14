import { addTrendingMovies } from "../utils/moiveSlice";
import useTmdbMovieList from "./useTmdbMovieList";

const selectTrending = (store) => store.movies.trendingMovies;

const useTrendingMovies = () => {
  useTmdbMovieList("movie/popular?language=en-US&page=2", selectTrending, addTrendingMovies);
};

export default useTrendingMovies;
