import React from "react";

/** Users can enter their name to receive a token from the API. */
export default function Entrance() {
  // TODO: call signup when form is submitted

  // 1. Import useState from React and useAuth from AuthContext at the top
  //    - useState will hold the name input
  //    - useAuth gives you access to signup()
import { useState } from "react";
import { useAuth } from "./AuthContext";

/** Users can enter their name to receive a token from the API. */
export default function Entrance() {
  // 2. Create local state for the input value, error messages, and loading
  const [name, setName] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // 3. Get signup function from AuthContext
  const { signup } = useAuth();

  // 4. Optionally create error and loading state if you want to show feedback

      if (!res.ok) {
      const text = await res.text(); // get error text from server
      throw new Error(
        `Authentication failed (${res.status}): ${text || res.statusText}`
      );
    }
}

  // 5. Write a handleSubmit function:
  //    - preventDefault() so page doesn’t refresh
  //    - call signup(name) from context
  //    - catch errors and update error state
  //    - toggle loading state on/off

  return (
    <>
      <h1>Cave Entrance</h1>
      <p>Your journey has brought you to the base of a rocky mountain.</p>
      <p>
        The quickest path forward is through the mountain's winding tunnels, but
        a sturdy metal gate sits closed before you.
      </p>
      <p>
        Two giant badgers stand guard on either side of the gate, their eyes
        fixed on you. The one on the left opens its mouth, and with a deep,
        rumbling voice, it asks, "Who approaches? Speak your name."
      </p>
      <form>
        <label>
          Name
          <input name="name" />
        </label>
        <button>Respond</button>
      </form>
    </>
  );
}
