import { createContext, useContext, useState } from "react";

const API = "https://fsa-jwt-practice.herokuapp.com";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState();
  const [location, setLocation] = useState("GATE");

  // TODO: signup

  // signup username and password
  async function signup(username) {
    // API requires a password...placeholder per example
    const password = "super-secret-999";

    // 1. Send POST request to /signup with username + password
    const res = await fetch(`${API}/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    // 2. If the response is NOT okay (e.g. 400 or 500), throw an error
    if (!res.ok) {
      const text = await res.text(); // get error text from server
      throw new Error(
        `Signup failed (${res.status}): ${text || res.statusText}`
      );
    }

    // 3. Parse the JSON body (should include success, message, and token)
    const data = await res.json();

    // 4. Check that we actually got a token back
    if (!data?.token) {
      throw new Error("No token returned from API.");
    }

    // 5. Save the token in state so we can use it later
    setToken(data.token);

    // 6. Update location to "TABLET" to move user to the next screen
    setLocation("TABLET");
  }

  // TODO: authenticate

  async function authenticate() {
    // 1. If we don’t have a token in state, throw an error right away
    //    (user must sign up first before they can authenticate).
    if (!token) {
      throw new Error("No token available. Please sign up first.");
    }

    // 2. Send GET request to /authenticate
    //    - Method: "GET"
    //    - Headers: include "Authorization" set to `Bearer ${token}`

    const res = await fetch(`${API}/authenticate`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`, // attach token from signup
      },
    });

    // 3. If the response is NOT okay, throw an error
    //    - read res.text() to include server’s message in the error

    if (!res.ok) {
      const text = await res.text(); // get error text from server
      throw new Error(
        `Authentication failed (${res.status}): ${text || res.statusText}`
      );
    }
    // 4. Parse the JSON body (should include success, message, data)
    const data = await res.json();

    // 5. If everything succeeded, update location to "TUNNEL"
    setLocation("TUNNEL");
  }

  // === Context value exposed to the app ===
  // Make sure to include token, signup, and authenticate so components can use them.
  const value = { location, token, signup, authenticate };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw Error("useAuth must be used within an AuthProvider");
  return context;
}
