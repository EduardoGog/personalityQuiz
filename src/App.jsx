import Header from './components/Header'
import { Routes, Route } from 'react-router-dom'
import './index.css'
import UserForm from './components/UserForm'
import Question from './components/Question'
import Results from './components/Results'
import { useState, useEffect } from 'react'

function App() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState([])
  const [userName, setUserName] = useState('')
  const [element, setElement] = useState('')
  const [artWork, setArtWork] = useState(null)


  const questions = [
    {
      question: "What's your favorite color?",
      options: ["Red 🔴", "Blue 🔵", "Green 🟢", "Yellow 🟡"],
    },
    {
      question: "Pick a season!",
      options: ["Summer ☀️", "Winter ❄️", "Spring 🌸", "Fall 🍂"],
    },
    {
      question: "Choose a pet!",
      options: ["Dragon 🐉", "Dolphin 🐬", "Turtle 🐢", "Eagle 🦅"],
    },
  ];

  const keywords = {
    Fire: "fire",
    Water: "water",
    Earth: "earth",
    Air: "air",
  };

  const elements = {
    "Red 🔴": "Fire",
    "Summer ☀️": "Fire",
    "Dragon 🐉": "Fire",

    "Blue 🔵": "Water",
    "Winter ❄️": "Water",
    "Dolphin 🐬": "Water",

    "Green 🟢": "Earth",
    "Spring 🌸": "Earth",
    "Turtle 🐢": "Earth",

    "Yellow 🟡": "Air",
    "Fall 🍂": "Air",
    "Eagle 🦅": "Air",
  };

  function handleAnswer(answer) {
    setAnswers([...answers, answer]);
    setCurrentQuestionIndex(currentQuestionIndex + 1);
  };

  function handleUserFormSubmit(name) {
    setUserName(name);
  };

  function determineElement(answers) {
    const counts = {};
    answers.forEach(function (answer) {
      const element = elements[answer];
      counts[element] = (counts[element] || 0) + 1;
    });
    return Object.keys(counts).reduce(function (a, b) {
      return counts[a] > counts[b] ? a : b
    });
  };

  async function fetchArtwork(keyword) {
    try {
      const searchRes = await fetch(
        `https://collectionapi.metmuseum.org/public/collection/v1/search?hasImages=true&q=${keyword}`
      );
      const searchData = await searchRes.json();

      if (!searchData.objectIDs || searchData.objectIDs.length === 0) {
        setArtWork(null);
        return;
      }
      const randomIndex = Math.floor(Math.random() * searchData.objectIDs.length);
      const objId = searchData.objectIDs[randomIndex];

      const objRes = await fetch(
        `https://collectionapi.metmuseum.org/public/collection/v1/objects/${objId}`
      );
      const objData = await objRes.json();
      setArtWork(objData.primaryImageSmall ? objData : null);
    } catch (err) {
      console.error("Error fetching artwork:", err);
      setArtWork(null);
    }
  }

  useEffect(
    function () {
      if (currentQuestionIndex === questions.length) {
        const selectedElement = determineElement(answers);
        setElement(selectedElement);
        fetchArtwork(keywords[selectedElement]);
      }
    },
    [currentQuestionIndex]
  );

  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<UserForm onSubmit={handleUserFormSubmit} />} />
        <Route
          path="/quiz"
          element={
            currentQuestionIndex < questions.length ? (
              <Question question={questions[currentQuestionIndex].question} options={questions[currentQuestionIndex].options} onAnswer={handleAnswer} />
            ) : (
              <Results element={element} artwork={artWork} />
            )
          }
        />
      </Routes>
    </div>
  )
}

export default App
