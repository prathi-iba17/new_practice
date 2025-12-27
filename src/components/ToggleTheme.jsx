import { useState } from "react";

function ToggleTheme() {
  const [dark, setDark] = useState(false);

  return (
    <div
      style={{
        background: dark ? "#222" : "#fff",
        color: dark ? "#fff" : "#000",
        padding: "20px"
      }}
    >
      <h2>{dark ? "Dark Mode" : "Light Mode"}</h2>
      <button onClick={() => setDark(!dark)}>Toggle</button>
    </div>
  );
}

export default ToggleTheme;
