import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import "./builder-settings.js";

createRoot(document.getElementById("root")!).render(<App />);
