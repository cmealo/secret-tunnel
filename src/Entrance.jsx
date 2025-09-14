// 1) Imports at the very top:
//    - useState will hold the input + feedback
//    - useAuth gives access to signup()
import { useState } from "react";
import { useAuth } from "./AuthContext";

/** Users can enter their name to receive a token from the API. */
export default function Entrance() {
  // 2) Local state for input + optional feedback (you can use these in Step 5)
  const [name, setName] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // 3) Get signup function from context
  const { signup } = useAuth();

  // 4) handleSubmit function
  async function handleSubmit(e) {
    // prevent the browser from reloading the page
    e.preventDefault();

    // clear any previous error message
    setError(null);

    try {
      // show loading state (disables button, changes label)
      setLoading(true);

      // call signup with the trimmed name
      await signup(name.trim());

      // if successful, AuthContext will update location → "TABLET"
    } catch (err) {
      // if signup fails, save error message in state to display in UI
      setError(err.message || "Signup failed.");
    } finally {
      // turn off loading spinner/disable
      setLoading(false);
    }
  }

  return (
    <>
      <h1>Cave Entrance</h1>
      <p>Your journey has brought you to the base of a rocky mountain.</p>
      <p>
        The quickest path forward is through the mountain&apos;s winding
        tunnels, but a sturdy metal gate sits closed before you.
      </p>
      <p>
        Two giant badgers stand guard on either side of the gate, their eyes
        fixed on you. The one on the left opens its mouth, and with a deep,
        rumbling voice, it asks, &quot;Who approaches? Speak your name.&quot;
      </p>

      {/* 5) Attach handleSubmit */}
      <form onSubmit={handleSubmit}>
        <label>
          Name
          {/* 6) Bind the input to state */}
          <input
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        {/* 7) Disable while loading; change label accordingly */}
        <button disabled={loading}>
          {loading ? "Summoning..." : "Respond"}
        </button>
      </form>

      {/* 8) Optional: show an error message */}
      {error && <p style={{ color: "crimson" }}>Error: {error}</p>}
    </>
  );
}
