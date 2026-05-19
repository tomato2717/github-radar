import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { initDatabase } from "./services/database";

async function bootstrap() {
  await initDatabase();

  ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
}

bootstrap().catch((error) => {
  console.error("Failed to start GitHub Radar", error);
});
