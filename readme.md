Overview
A responsive and interactive flashcard application built with React that allows users to study with digital flashcards. The app includes features like flipping cards, navigation between cards, adding new cards, deleting cards, and resetting to default content.

Features
Interactive Flashcards: Click on any card to flip it and reveal the answer

Navigation Controls: Move between cards with Previous and Next buttons

Card Management:

Add new custom flashcards

Delete current flashcard

Clear all flashcards

Reset to default set of flashcards

Responsive Design: Works on both desktop and mobile devices

Visual Feedback: Buttons change color on hover and disable when not applicable

Installation & Setup
Prerequisites

Node.js (version 14 or higher)

npm or yarn package manager

Installation Steps

# Clone or download the project files

# Install dependencies

npm install

# Start the development server

npm start
Project Structure

text
flashcard-app/
├── public/
│ └── index.html
├── src/
│ ├── components/
│ │ └── Flashcard.jsx
│ ├── App.jsx
│ ├── index.js
│ └── styles.css
├── package.json
└── README.md

Usage

Viewing Flashcards

Use the Previous and Next buttons to navigate through your flashcards

Click on any flashcard to flip it and view the answer

Adding New Cards

Enter a question in the "Enter Question" field

Enter the corresponding answer in the "Enter Answer" field

Click the "Add Card" button to save your new flashcard

Managing Cards

Click "Delete" to remove the current flashcard

Click "Clear All" to remove all flashcards

Click "Reset Default" to restore the original set of flashcards

Default Flashcards
The app comes with 15 pre-loaded flashcards covering topics like:

Geography (Capital of Japan, Largest planet)

Literature (Who wrote Romeo and Juliet)

Science (Chemical symbol of Gold, Speed of light)

Mathematics (Square root of 144, Value of π)

History (First US President, Year of Indian Independence)

Customization
You can easily customize the default flashcards by editing the defaultFlashcards array in the App.jsx file.

Technologies Used
React (with Hooks)

HTML5

CSS3 (with Flexbox and CSS Grid)

JavaScript (ES6+)

Browser Compatibility
This application works on all modern browsers including:

Chrome (recommended)

Firefox

Safari

Edge

Contributing
Feel free to fork this project and submit pull requests for any improvements. Some potential enhancements:

Adding categories/tags to flashcards

Implementing spaced repetition for learning

Adding card editing functionality

Creating import/export functionality
