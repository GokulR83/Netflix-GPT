import Login from "./Login";
import Browse from "./Browse";
import { createBrowserRouter, Navigate, Outlet, RouterProvider } from "react-router-dom";
import EntireMovie from "./EntireMovie";
import Header from "./Header";

const FirstComponent = () => {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <Outlet />
    </div>
  );
};

const Body = () => {
  const AppRouter = createBrowserRouter([
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/",
      element: <FirstComponent />,
      children: [
        {
          path: "/",
          element: <Browse />,
        },
        {
          path: "movie/:id",
          element: <EntireMovie />,
        },
      ],
    },
    {
      path: "*",
      element: <Navigate to="/" replace />,
    },
  ]);

  return <RouterProvider router={AppRouter} />;
};

export default Body;
