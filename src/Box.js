import React from 'react'

function Box({ clickedLetters, handleLetterClick, disabled }) {
   const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');


  return (
    <div className="mt-5">
      <div className="d-flex flex-wrap justify-content-center gap-3">
        {letters.map((letter, index) => (
          <button key={index} className="btn btn-info px-5 py-2" onClick={() => handleLetterClick(letter)} disabled={clickedLetters.includes(letter) || disabled}>
            {letter}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Box;
