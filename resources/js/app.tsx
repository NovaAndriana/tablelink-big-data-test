import React from "react";
import ReactDOM from "react-dom/client";
import Dashboard from "./pages/Dashboard.js";
import { FilterProvider } from "./context/FilterContext.js";

ReactDOM.createRoot(
  document.getElementById("app") as HTMLElement
).render(
  <React.StrictMode>
    <FilterProvider>
      <Dashboard />
    </FilterProvider>
  </React.StrictMode>
);
