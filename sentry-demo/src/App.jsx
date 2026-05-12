import { Link } from "react-router-dom";
import * as Sentry from "@sentry/react";

export default function App() {
  const throwError = () => {
    const apiResponse = {
      user: "jozefw",
      payload: {
        nested: {
          deep: {
            value: "THIS WOULD BE TRUNCATED NORMALLY"
          }
        }
      }
    };

    Sentry.setContext("debug_payload", apiResponse);

    throw new Error("Crash test");
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Home</h1>

      <nav>
        <Link to="/about">Go to About</Link>
      </nav>

      <button onClick={throwError}>
        Trigger Error
      </button>
    </div>
  );
}