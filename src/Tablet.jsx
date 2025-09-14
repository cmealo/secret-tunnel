// 1) Import useAuth from AuthContext
import { useState } from "react";
import { useAuth } from "./AuthContext";

/** Button that attempts to use the token in context when clicked */
export default function Tablet() {
  // TODO: call authenticate when form is submitted

  // 2) Get authenticate function from context
  const { authenticate } = useAuth();

  // 3) Create local error/loading state to show feedback
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // 4) Define handleSubmit

  async function handleSubmit(e) {
    e.preventDefault(); // stop the page from reloading
    setError(null); // clear any previous error

    try {
      setLoading(true); // show loading state
      await authenticate(); // call context function to validate token
      // if successful, AuthContext updates location → "TUNNEL"
    } catch (err) {
      setError(err.message || "Authentication failed.");
    } finally {
      setLoading(false); // turn off loading state
    }
  }

  return (
    <section>
      <p>
        The sound of your name thuds against the gate as the two badgers furrow
        their brows. The badger on the right beckons you to approach.
      </p>
      <p>"Only those who are pure of heart may pass."</p>
      <p>
        "Place your hand upon this stone tablet, and thus will your true self be
        revealed."
      </p>
      <p>
        It holds out a rectangular stone tablet carved with an intricate design.
      </p>
      <form onSubmit={handleSubmit}>
        <button disabled={loading}>
          {loading ? "Verifying..." : "Place your palm upon the tablet."}
        </button>
      </form>
      {/* show error if authentication fails */}
      {error && <p style={{ color: "crimson" }}>Error: {error}</p>}
    </section>
  );
}
