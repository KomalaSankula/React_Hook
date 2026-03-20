import { useState } from "react";

const LiveCharactor = () => {
  const [text, setText] = useState("");

  const maxLimit = 100;
  const warningLimit = 80;

  return (
    <div className="uptext">
      <h2>Text Area</h2>

      <textarea rows={5} cols={40} placeholder="Enter some text"value={text}
        maxLength={maxLimit} onChange={(e) => setText(e.target.value)}
      />

      <h3>Below Text</h3>
      <p>{text}</p>

   
      <p>
        Characters: {text.length}/{maxLimit}
      </p>

   
      {text.length >= warningLimit && text.length < maxLimit && (
        <p style={{ color: "orange" }}> Near limit</p>
      )}

  
      {text.length === maxLimit && (
        <p style={{ color: "red" }}>Limit reached!</p>
      )}
    </div>
  );
};

export default LiveCharactor;