import React from "react";
import ReactDOM from "react-dom/client";
import * as Sentry from "@sentry/react";
import App from "./App";
import About from "./pages/About";
import { BrowserRouter, Routes, Route } from "react-router-dom";

Sentry.init({
  dsn: "https://0cf512e1a98c8323a5596bbca9aed658@o4511373263568896.ingest.us.sentry.io/4511373700628480",
  tracesSampler: (context) => {
    const route = context.transactionContext.name;

    if (route === "/about") {
      return 0.1; // aggressively sample /about
    }

    return 1.0; // keep other routes
  },
  sendDefaultPii: true,
  normalizeDepth: 10, 
  maxValueLength: 1000,
  tracesSampleRate: 0.1
});


ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/about" element={<About />} />
    </Routes>
  </BrowserRouter>
);

