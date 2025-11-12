import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import First from "./First";
import App from "./First";
import Second from "./Second";
import Third from "./Third";
import ScrollBasedMovement from "./Day11-scrollBasedMovement";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <First /> */}
    {/* <App /> */}
    {/* <Second /> */}
    {/* <Third /> */}
    <ScrollBasedMovement />
  </StrictMode>
);
