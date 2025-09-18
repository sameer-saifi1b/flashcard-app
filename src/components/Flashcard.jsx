import React, { useState } from "react";

const Flashcard = ({ card }) => {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className={`flashcard ${flipped ? "flipped" : ""}`}
      onClick={() => setFlipped(!flipped)}
    >
      <div className="inner">
        <div className="front">
          <p>
            <b>Q:</b> {card.question}
          </p>
        </div>
        <div className="back">
          <p>
            <b>A:</b> {card.answer}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Flashcard;
