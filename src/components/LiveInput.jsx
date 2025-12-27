import { useState } from "react";

function LiveInput() {
  const [value, setValue] = useState("");

  return (
    <>
      <input
        type="text"
        placeholder="Type here"
        onChange={(e) => setValue(e.target.value)}
      />
      <p>You typed: {value}</p>
    </>
  );
}

export default LiveInput;
