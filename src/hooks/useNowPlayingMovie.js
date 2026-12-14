import { addNowPlayingMovies } from "../utils/moiveSlice";
import useTmdbMovieList from "./useTmdbMovieList";

const selectNowPlaying = (store) => store.movies.nowPlayingMovies;

const useNowPlayingMovie = () => {
  useTmdbMovieList("movie/now_playing?language=en-US&page=1", selectNowPlaying, addNowPlayingMovies);
};

export default useNowPlayingMovie;
