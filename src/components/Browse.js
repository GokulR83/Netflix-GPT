import useNowPlayingMovie from "../hooks/useNowPlayingMovie";
import MainContainer from "./MainContainer";
import SecondaryContainer from "./SecondaryContainer";
import useTrendingMovies from "../hooks/useTrendingMovies";
import useTopRatedMovies from "../hooks/useTopRatedMovies";
import useUpComingMovies from "../hooks/useUpComingMovies";
import useTopRatedMovies2 from "../hooks/useTopRatedMovies2";
import { useDispatch, useSelector } from "react-redux";
import GptSearch from "./GptSearch";
import { clearTmdbError } from "../utils/moiveSlice";
import { setToggleGptSearch } from "../utils/gptSlice";
import { BG_URL } from "../utils/constants";

const TmdbEmptyState = ({ onRetry, onOpenGpt }) => (
  <div className="relative min-h-screen bg-black text-white overflow-hidden">
    {/* Cinematic full-bleed backdrop */}
    <div className="absolute inset-0 h-[75vh]">
      <img
        src={BG_URL}
        alt=""
        className="w-full h-full object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/70" />
    </div>

    {/* Netflix / Hotstar style hero message */}
    <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-14 pt-36 md:pt-48 pb-16">
      <span className="inline-block text-xs font-bold tracking-widest uppercase text-red-500 mb-3">
        Connection Unavailable
      </span>
      <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold max-w-2xl leading-tight">
        Unable to load titles right now
      </h1>
      <p className="mt-4 text-sm sm:text-base md:text-lg text-gray-300 max-w-xl leading-relaxed">
        We couldn&apos;t reach the movie catalog on your current network. Check your
        connection or switch to <span className="text-white font-medium">1.1.1.1</span> DNS / VPN and try again.
      </p>

      <div className="flex flex-wrap items-center gap-3 mt-7">
        <button
          type="button"
          onClick={onRetry}
          className="px-6 py-2.5 md:px-8 md:py-3 bg-white hover:bg-white/85 text-black font-bold rounded-md text-sm md:text-base transition-colors"
        >
          ↻ Try Again
        </button>
        <button
          type="button"
          onClick={onOpenGpt}
          className="px-6 py-2.5 md:px-8 md:py-3 bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white font-semibold rounded-md text-sm md:text-base transition-colors"
        >
          Explore GPT Search
        </button>
      </div>
    </div>

    {/* Subtle Netflix-style empty shelf preview */}
    <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-14 pb-16 space-y-8 opacity-40">
      {["Now Playing", "Trending Now"].map((label) => (
        <div key={label}>
          <div className="text-sm md:text-base font-semibold text-gray-400 mb-3">
            {label}
          </div>
          <div className="flex gap-3 md:gap-4 overflow-hidden">
            {Array.from({ length: 7 }).map((_, idx) => (
              <div
                key={idx}
                className="w-32 sm:w-36 md:w-44 aspect-[2/3] rounded-md bg-gradient-to-b from-white/10 to-white/[0.03] border border-white/5 shrink-0"
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
);

const BrowseContent = () => {
  const dispatch = useDispatch();
  const toggleGptSearch = useSelector((store) => store.gpt.toggleGptSearch);
  const { tmdbError, nowPlayingMovies } = useSelector((store) => store.movies);

  useNowPlayingMovie();
  useTrendingMovies();
  useTopRatedMovies();
  useTopRatedMovies2();
  useUpComingMovies();

  if (toggleGptSearch) {
    return (
      <div className="min-h-screen bg-black text-white">
        <GptSearch />
      </div>
    );
  }

  if (tmdbError && !nowPlayingMovies?.length) {
    return (
      <TmdbEmptyState
        onRetry={() => dispatch(clearTmdbError())}
        onOpenGpt={() => dispatch(setToggleGptSearch())}
      />
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <MainContainer />
      <SecondaryContainer />
    </div>
  );
};

const Browse = () => {
  const user = useSelector((store) => store.user);
  if (!user) return <div className="min-h-screen bg-black" />;
  return <BrowseContent />;
};

export default Browse;
