import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import TestIcon from "./testIcon"; // Esto causará el error que tienes
import { BrowserRouter } from "react-router-dom";
import { CarritoApp } from "./CarritoApp";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <StrictMode>
      <CarritoApp />
      <TestIcon />
    </StrictMode>
  </BrowserRouter>,
);
