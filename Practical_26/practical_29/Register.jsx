
import React, { useState } from "react";

function Register() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      setError("Email is required");
    } else {
      setMessage("Registration successful");
      setError("");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button type="submit">Register</button>

      <p>{error}</p>
      <p>{message}</p>
    </form>
  );
}

export default Register;
