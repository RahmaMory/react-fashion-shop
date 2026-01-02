import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./Components/Home/Home";

import AnkleBoots from "./Components/Category/AnkleBoots/AnkleBoots";
import Pumps from "./Components/Category/Pumps/Pumps";
import Sneakers from "./Components/Category/Sneakers/Sneakers";
import Flats from "./Components/Category/Flats/Flats";
import Layout from "./Layout/Layout";
import NotFound from "./Components/NotFound/NotFound";
import CrossbodyBags from "./Components/Category/CrossbodyBags/CrossbodyBags";
import HandBags from "./Components/Category/HandBags/HandBags";
import ShoulderBags from "./Components/Category/ShoulderBags/ShoulderBags";
function App() {

  const router = createBrowserRouter([
    {
      path: "",
      element: <Layout />,
      children: [
        { index: true, element: <Home /> },

        { path: "ankleBoots", element: <AnkleBoots /> },
        { path: "pumps", element: <Pumps /> },
        { path: "sneakers", element: <Sneakers /> },
        { path: "flats", element: <Flats /> },
          { path: "crossbodyBags", element: <CrossbodyBags /> },
        { path: "handBags", element: <HandBags/> },
        { path: "shoulderBags", element: <ShoulderBags /> },

                 {path:'*', element:<NotFound/>},

      ],
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
