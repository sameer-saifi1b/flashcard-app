import React, { useState } from "react";
import Flashcard from "./components/Flashcard";

const defaultFlashcards = [
  { question: "Capital of Japan?", answer: "Tokyo" },
  { question: "Largest planet in our Solar System?", answer: "Jupiter" },
  { question: "Who wrote 'Romeo and Juliet'?", answer: "William Shakespeare" },
  { question: "Chemical symbol of Gold?", answer: "Au" },
  { question: "Speed of light in vacuum?", answer: "3 × 10⁸ m/s" },
  { question: "Human body’s largest organ?", answer: "Skin" },
  { question: "√144 = ?", answer: "12" },
  { question: "7 × 8 = ?", answer: "56" },
  { question: "Value of π (approx)?", answer: "3.141" },
  { question: "Father of Computers?", answer: "Charles Babbage" },
  { question: "Full form of HTTP?", answer: "HyperText Transfer Protocol" },
  { question: "Binary of 5?", answer: "101" },
  {
    question: "Who was the first President of the USA?",
    answer: "George Washington",
  },
  { question: "Year of Indian Independence?", answer: "1947" },
  { question: "Who discovered America?", answer: "Christopher Columbus" },
];

function App() {
  const [flashcards, setFlashcards] = useState(defaultFlashcards);
  const [index, setIndex] = useState(0);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const nextCard = () => {
    if (index < flashcards.length - 1) setIndex(index + 1);
  };

  const prevCard = () => {
    if (index > 0) setIndex(index - 1);
  };

  const addCard = () => {
    if (question.trim() && answer.trim()) {
      setFlashcards([...flashcards, { question, answer }]);
      setQuestion("");
      setAnswer("");
    }
  };

  const deleteCard = () => {
    if (flashcards.length > 0) {
      const newCards = flashcards.filter((_, i) => i !== index);
      setFlashcards(newCards);
      setIndex((prev) => (prev > 0 ? prev - 1 : 0));
    }
  };

  const clearAll = () => {
    setFlashcards([]);
    setIndex(0);
  };

  const resetDefault = () => {
    setFlashcards(defaultFlashcards);
    setIndex(0);
  };

  return (
    <div className="container">
      <h1>📚 Flashcard App</h1>

      {flashcards.length > 0 ? (
        <Flashcard card={flashcards[index]} />
      ) : (
        <p>No flashcards available. Please add one!</p>
      )}

      <div className="controls">
        <button onClick={prevCard} disabled={index === 0}>
          Previous
        </button>
        <button onClick={nextCard} disabled={index === flashcards.length - 1}>
          Next
        </button>
        <button className="delete-btn" onClick={deleteCard}>
          Delete
        </button>
        <button className="clear-btn" onClick={clearAll}>
          Clear All
        </button>
        <button className="reset-btn" onClick={resetDefault}>
          Reset Default
        </button>
      </div>

      <div className="add-card">
        <h2>Add New Flashcard</h2>
        <input
          type="text"
          placeholder="Enter Question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />
        <input
          type="text"
          placeholder="Enter Answer"
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
        />
        <button onClick={addCard}>Add Card</button>
      </div>
    </div>
  );
}

export default App;
