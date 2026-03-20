import { useState } from "react";

const ShowMoreLess = () => {
  const [showFull, setShowFull] = useState(false);

  const text =
    "React is a popular JavaScript library used for building user interfaces. It helps developers create reusable components and manage UI efficiently. It is widely used in modern web development.";

  const limit = 100;

  return (
    <div style={{ width: "300px", margin: "20px" }}>
      <h2>Show More / Show Less</h2>

      <p>
        {showFull ? text : text.slice(0, limit) + "..."}
      </p>

      <button onClick={() => setShowFull(!showFull)}>
        {showFull ? "Show Less" : "Show More"}
      </button>
    </div>
  );
};

export default ShowMoreLess;