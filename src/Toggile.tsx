import { useState } from "react";

const PasswordToggle = () => {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);

  return (
    <div style={{ margin: "20px" }}>
      <h2>Password Input</h2>

      <input
        type={show ? "text" : "password"}
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}  />

      <button onClick={() => setShow(!show)}>
        {show ? "Hide" : "Show"}
      </button>
    </div>
  );
};

export default PasswordToggle;