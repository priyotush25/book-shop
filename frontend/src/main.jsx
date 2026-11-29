import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router/dom";
import Routes from "./routes/Routes";
import { ToastContainer } from 'react-toastify';
import AuthProvider from "./providers/AuthProvider";


createRoot(document.getElementById("root")).render(

  <>
    <AuthProvider>
      <RouterProvider router={Routes} />,
      <ToastContainer />
    </AuthProvider>

  </>

);
