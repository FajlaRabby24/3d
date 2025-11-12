import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
// import App from "./App.jsx";
import Scene from "./First.jsx";
import Second from "./Second.jsx";
import Third from "./Thirs.jsx";
import Fourt from "./Fourt.jsx";
import Fifth from "./Fifth.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <Scene /> */}
    {/* <Second /> */}
    {/* <Third /> */}
    {/* <Fourt /> */}
    <Fifth />
  </StrictMode>
);
