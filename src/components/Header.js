import React, { useEffect } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../utils/firebase";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addUser, removeUser } from "../utils/userSlice";
import { DEFAULT_USER_ICON } from "../utils/constants";
import { setToggleGptSearch } from "../utils/gptSlice";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const user = useSelector((store) => store.user);
  const toggleGptSearch = useSelector((store) => store.gpt.toggleGptSearch);

  const handleSignOut = () => {
    signOut(auth)
      .then(() => {
        navigate("/login");
      })
      .catch((error) => {
        console.error("Sign out failed:", error);
      });
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        const { uid, email, displayName, photoURL } = firebaseUser;
        dispatch(addUser({ uid, email, displayName, photoURL }));
        if (location.pathname === "/login") {
          navigate("/");
        }
      } else {
        dispatch(removeUser());
        if (location.pathname !== "/login") {
          navigate("/login");
        }
      }
    });
    return () => unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLogoClick = () => {
    if (toggleGptSearch) {
      dispatch(setToggleGptSearch());
    }
    if (user && location.pathname !== "/") {
      navigate("/");
    }
  };

  const handleToggleGpt = () => {
    if (location.pathname !== "/") {
      navigate("/");
      if (!toggleGptSearch) {
        dispatch(setToggleGptSearch());
      }
      return;
    }
    dispatch(setToggleGptSearch());
  };

  return (
    <header className="fixed top-0 left-0 w-full px-4 md:px-8 py-2 bg-gradient-to-b from-black/90 via-black/60 to-transparent z-40 flex items-center justify-between transition-colors">
      <button
        type="button"
        onClick={handleLogoClick}
        className="focus:outline-none flex items-center"
        aria-label="StreamGPT Home"
      >
        <span className="text-red-600 font-black tracking-tighter text-2xl md:text-3xl select-none">
          STREAM<span className="text-white">GPT</span>
        </span>
      </button>

      {user && (
        <div className="flex items-center gap-3 md:gap-5 text-white">
          <button
            type="button"
            onClick={handleToggleGpt}
            className="px-3 md:px-4 py-1.5 rounded-md text-xs md:text-sm font-semibold bg-purple-700/80 hover:bg-purple-600 text-white transition-colors"
          >
            {toggleGptSearch ? "Home" : "GPT Search"}
          </button>

          <div className="flex items-center gap-2">
            <img
              className="rounded w-8 h-8 md:w-9 md:h-9 object-cover border border-white/20"
              src={user.photoURL || DEFAULT_USER_ICON}
              onError={(e) => {
                e.currentTarget.src = DEFAULT_USER_ICON;
              }}
              alt={user.displayName || "User"}
            />
            <span className="hidden md:inline text-sm font-medium text-gray-200 max-w-[120px] truncate">
              {user.displayName}
            </span>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            className="text-xs md:text-sm border border-red-600 rounded-md px-3 md:px-4 py-1.5 hover:bg-red-600 text-white font-medium transition-colors"
          >
            Sign Out
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
