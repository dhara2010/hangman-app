import './App.css';
import Box from './Box';
import React, { useState } from 'react'

function App() {
  const words = ["Apple", "Banana", "Cherry", "DragonFruit", "Guava", "Litchi", "BlackBerry", "Orange", "peach", "Strawberry", "ramphal", "pineapple", "mango" ,"Avocado", "pomegranate" ,"papaya", "pear", "plum"];

  const [fruit, setFruit] = useState(words[Math.floor(Math.random() * words.length)].toUpperCase());
  const [clickedLetters, setClickedLetters] = useState([]);
  const [wrongGuesses, setWrongGuesses] = useState(0);
  const maxChances = 5;

  const handleLetterClick = (letter) => {
    if(clickedLetters.includes(letter)) return;
    setClickedLetters([...clickedLetters, letter]);

    if(!fruit.includes(letter)){
      setWrongGuesses(wrongGuesses + 1);
    }
  };

  const hiddenword = fruit.split('').map((char, index) => (
    <span key={index} className='mx-1 fs-4'>
      {clickedLetters.includes(char) ? char : '_'}
    </span>
  ));

  const handleNewGame = () => {
    const newFruit = words[Math.floor(Math.random() * words.length)].toUpperCase();
    setFruit(newFruit);
    setClickedLetters([]);
    setWrongGuesses(0);
  };

  const isGameOver = wrongGuesses >= maxChances;
  const isGameWon = fruit.split('').every(char => clickedLetters.includes(char));


  return (
    <div className="App container">
      <h1 className="text-warning text-uppercase my-5">Hangman Game- Guess the fruit name</h1>
      <h6>
        Hangman is a fruits-name-guessing game. Start a new game, guess letters
        to reveal the word, and avoid drawing the hangman by making
        incorrect guesses. Win by guessing the word before the hangman
        is complete. Have fun!
      </h6>
      <p>{hiddenword}</p>
      {isGameWon && <h3 className="text-success">🎉 You Won!</h3>}
      {isGameOver && !isGameWon && (
        <h3 className='text-danger'>You Lost! Word was: <b>{fruit}</b> </h3>
      )}
       <p>Wrong Guesses Left: {maxChances - wrongGuesses}</p>
      <Box clickedLetters={clickedLetters} handleLetterClick={handleLetterClick} disabled={isGameOver || isGameWon} />
      <button className="btn btn-primary mt-5" onClick={handleNewGame}>New Game</button>
    </div>
  );
}

export default App;
