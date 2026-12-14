import { useRef, useState } from "react";
import Header from "./Header";
import { formValidate } from "../utils/formValidation";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { auth } from "../utils/firebase";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { BG_URL, DEFAULT_USER_ICON } from "../utils/constants";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [isSignInForm, setIsSignInForm] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const email = useRef(null);
  const password = useRef(null);
  const name = useRef(null);

  const toggleSignInForm = () => {
    setErrorMessage(null);
    setIsSignInForm((prev) => !prev);
  };

  const handleClick = async () => {
    const emailVal = email.current?.value?.trim() || "";
    const passwordVal = password.current?.value || "";
    const nameVal = name.current?.value?.trim() || "";

    if (!isSignInForm && !nameVal) {
      setErrorMessage("Please enter your full name");
      return;
    }

    const message = formValidate(emailVal, passwordVal);
    setErrorMessage(message);
    if (message) return;

    setIsSubmitting(true);
    try {
      if (!isSignInForm) {
        await createUserWithEmailAndPassword(auth, emailVal, passwordVal);
        await updateProfile(auth.currentUser, {
          displayName: nameVal,
          photoURL: DEFAULT_USER_ICON,
        });
        const { uid, email: userEmail, displayName, photoURL } = auth.currentUser;
        dispatch(addUser({ uid, email: userEmail, displayName, photoURL }));
        navigate("/");
      } else {
        await signInWithEmailAndPassword(auth, emailVal, passwordVal);
        navigate("/");
      }
    } catch (error) {
      if (isSignInForm) {
        setErrorMessage("Invalid email or password. Please try again.");
      } else {
        setErrorMessage(error.message || "Could not create account. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-black">
      <Header />
      <div className="fixed inset-0">
        <img
          src={BG_URL}
          className="object-cover w-full h-full opacity-60"
          alt="Netflix background"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/70" />
      </div>

      <div className="relative z-10 flex items-center justify-center min-h-screen px-4 pt-20 pb-10">
        <form
          className="w-full max-w-md p-8 md:p-12 bg-black/85 rounded-lg text-white shadow-2xl border border-white/10"
          onSubmit={(e) => {
            e.preventDefault();
            handleClick();
          }}
        >
          <h1 className="text-3xl font-bold mb-6">
            {isSignInForm ? "Sign In" : "Sign Up"}
          </h1>

          {!isSignInForm && (
            <input
              ref={name}
              placeholder="Full Name"
              type="text"
              autoComplete="name"
              className="py-3 px-4 mb-4 rounded bg-gray-800/90 border border-gray-700 focus:border-white focus:outline-none w-full text-sm"
            />
          )}

          <input
            ref={email}
            placeholder="Email Address"
            type="email"
            autoComplete="email"
            className="py-3 px-4 mb-4 rounded bg-gray-800/90 border border-gray-700 focus:border-white focus:outline-none w-full text-sm"
          />

          <input
            ref={password}
            placeholder="Password"
            type="password"
            autoComplete={isSignInForm ? "current-password" : "new-password"}
            className="py-3 px-4 mb-2 rounded bg-gray-800/90 border border-gray-700 focus:border-white focus:outline-none w-full text-sm"
          />

          {errorMessage && (
            <p className="text-red-500 text-sm font-medium mt-2">{errorMessage}</p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="py-3 px-4 mt-6 mb-4 text-white font-semibold bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed rounded w-full transition-colors"
          >
            {isSubmitting
              ? isSignInForm
                ? "Signing In..."
                : "Creating Account..."
              : isSignInForm
              ? "Sign In"
              : "Sign Up"}
          </button>

          <p className="text-gray-400 text-sm mt-2">
            {!isSignInForm ? "Already have an account? " : "New to StreamGPT? "}
            <button
              type="button"
              onClick={toggleSignInForm}
              className="text-white font-semibold hover:underline"
            >
              {!isSignInForm ? "Sign In now" : "Sign Up now"}
            </button>
          </p>

          <p className="text-[11px] text-gray-500 mt-5 pt-4 border-t border-white/10 text-center">
            Portfolio Demo Project — AI Movie Explorer (Not affiliated with Netflix)
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
