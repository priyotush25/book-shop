import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router/dom";
import Routes from "./routes/Routes";
import { ToastContainer } from 'react-toastify';


createRoot(document.getElementById("root")).render(

  <>
    <RouterProvider router={Routes} />,
    <ToastContainer />
  </>

);
