// Entry point: Vite loads this file from index.html and React takes over the #root div.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./styles/default.css";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        {/* BrowserRouter lets each page have its own URL (/introduction, /contract, ...) without reloading. */}
        <BrowserRouter>
            <App />
        </BrowserRouter>
    </StrictMode>
);
