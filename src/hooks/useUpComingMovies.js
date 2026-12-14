import { addUpComingMovies } from "../utils/moiveSlice";
import useTmdbMovieList from "./useTmdbMovieList";

const selectUpcoming = (store) => store.movies.upComingMovies;

const useUpComingMovies = () => {
  useTmdbMovieList("movie/upcoming?language=en-US&page=1", selectUpcoming, addUpComingMovies);
};

export default useUpComingMovies;
