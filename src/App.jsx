
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Menu from "./components/Menu";
import Review from "./components/Review";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { AppProvider } from "./context/AppContext";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <>
        <Navbar /> <Home />
      </>
    ),
  },
  {
    path: "/Menu",
    element: (
      <>
        <Navbar /> <Menu />
      </>
    ),
  },
  {
    path: "/About",
    element: (
      <>
        <Navbar /> <About />
      </>
    ),
  },
  {
    path: "/Review",
    element: (
      <>
        <Navbar /> <Review />
      </>
    ),
  },
]);

const App = () => {
  return (
    <AppProvider>
      <RouterProvider router={router} />
    </AppProvider>
  );
};

export default App;
