import React from "react";
import ReactDOM from "react-dom/client";
import * as Sentry from "@sentry/react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import App from "./App";

// STEP A — initialize Sentry
Sentry.init({
  dsn: "PASTE_YOUR_DSN_HERE",

  // enables performance tracking (spans + traces)
  integrations: [
    Sentry.browserTracingIntegration(),
  ],

  // global sampling rate (we’ll override later)
  tracesSampleRate: 1.0,
});

// STEP B — simple router
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
]);

// STEP C — render app
ReactDOM.createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />
);