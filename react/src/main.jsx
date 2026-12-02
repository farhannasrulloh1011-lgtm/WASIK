import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./components/App";
import { ModeProvider } from "./hooks/useMode";
import "./styles/main.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ModeProvider>
      <App />
    </ModeProvider>
  </StrictMode>
);
