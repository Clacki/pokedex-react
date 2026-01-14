/** @format */
import { lazy, Suspense, useEffect } from "react";
import { useDispatch } from "react-redux";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { fetchMultiplePokemonById } from "./RTK/pokemon/thunk";
import RootLayout from "./components/layout/RootLayout";
import PokedexLayout from "./components/layout/PokedexLayout";
import LoadingFallback from "./components/ui/LoadingFallback";

const Main = lazy(() => import("./pages/Main"));
const Detail = lazy(() => import("./pages/Detail"));
const Search = lazy(() => import("./pages/Search"));
const Favorites = lazy(() => import("./pages/Favorites"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        element: <PokedexLayout />,
        children: [
          { index: true, element: <Main /> },
          { path: "search", element: <Search /> },
          { path: "favorites", element: <Favorites /> },
        ],
      },
      { path: "detail/:id", element: <Detail /> },
    ],
  },
]);

export default function App() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchMultiplePokemonById(251));
  }, [dispatch]);

  return (
    <Suspense fallback={<LoadingFallback lable="도감 불러오는중.." />}>
      <RouterProvider router={router} />
    </Suspense>
  );
}
