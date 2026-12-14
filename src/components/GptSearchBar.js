import React, { useRef } from "react";
import { model } from "../utils/gemini";
import { API_OPTIONS, GEMINI_API_KEY } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addGptResults, setGptError, setGptLoading } from "../utils/gptSlice";

const SAMPLE_PROMPTS = [
  "Mind-bending sci-fi thrillers",
  "90s feel-good comedies",
  "Top Tamil action movies",
  "Oscar-winning dramas",
];

const GptSearchBar = () => {
  const dispatch = useDispatch();
  const searchText = useRef(null);
  const { isLoading, error } = useSelector((store) => store.gpt);

  const getEachMovieDetails = async (movieName) => {
    const response = await fetch(
      `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(
        movieName
      )}&include_adult=false&language=en-US&page=1`,
      API_OPTIONS
    );
    if (!response.ok) {
      throw new Error(`TMDB search failed (${response.status})`);
    }
    const json = await response.json();
    return json.results || [];
  };

  const runSearch = async (query) => {
    const trimmed = query.trim();
    if (!trimmed) {
      dispatch(setGptError("Please enter what kind of movies you're looking for."));
      return;
    }

    if (!GEMINI_API_KEY) {
      dispatch(setGptError("Gemini API key is missing. Add REACT_APP_GEMINI_API_KEY in .env.local."));
      return;
    }

    dispatch(setGptLoading(true));
    try {
      const prompt = `Act as a movie recommendation system. Suggest exactly 5 movies for the query: "${trimmed}". Return ONLY a comma-separated list of the 5 movie titles with no quotes, numbering, or extra text. Example: Inception, Interstellar, The Matrix, Arrival, Ex Machina`;

      const result = await model.generateContent(prompt);
      const rawText = result.response.text();

      const gptResults = rawText
        .split(",")
        .map((title) => title.replace(/^[\d.\s'"]+|['"\n\r]+$/g, "").trim())
        .filter(Boolean)
        .slice(0, 5);

      if (gptResults.length === 0) {
        throw new Error("Could not parse movie recommendations from AI.");
      }

      const movieResults = await Promise.all(
        gptResults.map((movie) => getEachMovieDetails(movie))
      );

      dispatch(addGptResults({ movieResults, movieQuery: gptResults }));
    } catch (err) {
      console.error("GPT Search error:", err);
      dispatch(
        setGptError(
          err?.message || "Failed to fetch AI recommendations. Please try again."
        )
      );
    }
  };

  const handleGPTClick = () => {
    runSearch(searchText.current?.value || "");
  };

  const handleSampleClick = (sample) => {
    if (searchText.current) {
      searchText.current.value = sample;
    }
    runSearch(sample);
  };

  return (
    <div className="pt-28 md:pt-32 px-4 flex flex-col items-center">
      <div className="w-full max-w-3xl bg-black/85 border border-white/10 rounded-xl p-5 md:p-6 shadow-2xl">
        <h1 className="text-xl md:text-2xl font-bold text-white mb-4 text-center">
          What would you like to watch today?
        </h1>

        <form
          className="flex flex-col sm:flex-row gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            handleGPTClick();
          }}
        >
          <input
            ref={searchText}
            type="text"
            className="flex-1 px-4 py-3 rounded-lg bg-gray-900 text-white border border-gray-700 focus:border-red-500 focus:outline-none text-sm md:text-base"
            placeholder="e.g., Funny Indian retro movies or sci-fi like Inception"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="py-3 px-6 text-white font-semibold bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors whitespace-nowrap"
          >
            {isLoading ? "Searching..." : "Search"}
          </button>
        </form>

        <div className="flex flex-wrap gap-2 mt-4 justify-center">
          {SAMPLE_PROMPTS.map((sample) => (
            <button
              key={sample}
              type="button"
              disabled={isLoading}
              onClick={() => handleSampleClick(sample)}
              className="text-xs px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-gray-200 transition-colors disabled:opacity-50"
            >
              {sample}
            </button>
          ))}
        </div>

        {error && (
          <p className="mt-4 text-center text-sm text-red-400 bg-red-950/50 border border-red-800/60 rounded-lg py-2 px-3">
            {error}
          </p>
        )}
      </div>
    </div>
  );
};

export default GptSearchBar;
