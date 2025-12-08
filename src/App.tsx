import {
  createBrowserRouter,
  RouterProvider,
  Outlet,
  Navigate,
} from "react-router-dom";
import { MainLayout } from "@/components/layout/main-layout";
import {
  Home,
  About,
  SearchResults,
  homeLoader,
  searchResultsLoader,
} from "./pages";

const Layout = () => {
  return (
    <MainLayout>
      <Outlet />
    </MainLayout>
  );
};

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: "*",
        element: <Navigate to="/" replace={true} />,
      },
      {
        path: "/",
        element: <Home />,
        loader: homeLoader,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/search",
        element: <SearchResults />,
        loader: searchResultsLoader,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
