import { useState, useEffect } from "react";

function TextDemo() {
  const [text, setText] = useState("Hello React");

  useEffect(() => {
    console.log("Page Loaded");
  }, []);

  useEffect(() => {
    console.log("Text Changed:", text);
  }, [text]);

  return (
    <>
      <h2>{text}</h2>
      <button onClick={() => setText("Text Changed!")}>Change Text</button>
    </>
  );
}

export default TextDemo;
