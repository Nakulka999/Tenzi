{
  /* 
  we use this rather than manually adding 10 <Dice /> 
  as now later you can replace the 10 with a state or prop to render dice based on game logic
  and you can track each element uniquely
        
        
  {[...Array(10)].map((_, i) => (
      <Dice value={randomDiceArr[i].value} held={false} onClick={() => diceOnClick(randomDiceArr[i].i)} key={randomDiceArr[i].id}/>
  ))}

  */
}

{
  /*
  const [randomDiceArr, setRandomDiceArr] = useState([]);
  for (let i=0; i<10; i++){
    randomNumberArr.push(Math.floor(Math.random() * 6) + 1)
  }  USE THIS INSTEAD:  [...Array(10)].map(() => Math.floor(Math.random() * 6) + 1)
  */
}

import { useEffect, useState } from "react";
import Dice from "./Dice";

import Confetti from "react-confetti";

export default function App() {



  // For the "Time" part:
  const [secondsElapsed, setSecondsElapsed] = useState(0);

  useEffect(() => {
    // setInterval runs every 1 second
    setInterval(() => {
      setSecondsElapsed((prev) => prev + 1);
    }, 1000); // 1000ms = 1s

    // cleanup function to stop interval when component unmounts
    return () => clearInterval(interval);
  }, []);

  // Convert seconds to MM:SS format
  const formatTime = (totalSeconds) => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };





  const [allHeld, setAllHeld] = useState(false);
  const [allValueSame, setAllValueSame] = useState(false);
  const [randomDiceArr, setRandomDiceArr] = useState(getRandomDiceArr());
  const [numberOfRolls, setNumberOfRolls] = useState(0);

  const width = window.innerWidth;
  const height = window.innerHeight;

  function getRandomDiceArr() {
    return [...Array(10)].map((_, i) => ({
      id: i + 1,
      value: Math.floor(Math.random() * 6) + 1,
      held: false,
    }));
  }

  // Reroll dice that are not held
  function reRoll() {
    if (allHeld && allValueSame) {
      window.location.reload(); // refreshes the entire page
    } else {
      setNumberOfRolls(numberOfRolls + 1);
      setRandomDiceArr((prevDice) =>
        prevDice.map((dice) =>
          dice.held
            ? dice
            : { ...dice, value: Math.floor(Math.random() * 6) + 1 }
        )
      );
    }
  }

  // Toggle held state of a dice
  function diceOnClick(id) {
    setRandomDiceArr((prevDice) =>
      prevDice.map((dice) =>
        dice.id === id ? { ...dice, held: !dice.held } : dice
      )
    );
  }

  {
    /*
      let sum = 0;
      useEffect( () => {
    for(let i=0; i<10; i++){
      sum += randomDiceArr[i].held;
    }
    if(sum === 10){
      setAllHeld(true)
    }
    if(sum !== 10){
      setAllHeld(false)
    }
  }, [randomDiceArr])
    */
  }
  // USE THE BELOW CODE INSTEAD OF THE ABOVE PART AS IT MORE EFFICIENT:
  useEffect(() => {
    setAllHeld(randomDiceArr.every((die) => die.held));
    setAllValueSame(
      randomDiceArr.every((dice) => dice.value === randomDiceArr[0].value)
    );
  }, [randomDiceArr]);

  return (
    <main className="main">
      <h1 className="heading">Tenzi</h1>

      <p className="description">
        Roll until all dice are the same. Click each dice to freeze it at its
        current value between rolls.
        <br />
        Try to get the fastest time!
      </p>

      <div className="stats">
        <h3 className="statsHeading">Rolls</h3>
        <h3 className="statsHeading">Time</h3>
        <h3 className="stats">{numberOfRolls}</h3>
        <h3 className="stats">
          {
            (allHeld && allValueSame) ? formatTime(10) : formatTime(secondsElapsed)
            // HOW CAN I STORE A VAR instance = secondsElasped and it should not change every seond instead of "formatTime(10)" 
          }
        </h3>
      </div>

      <br />
      <br />

      <div className="diceWrapper">
        {randomDiceArr.map((dice) => (
          <Dice
            value={dice.value}
            held={dice.held}
            onClick={() => diceOnClick(dice.id)}
            key={dice.id}
          />
        ))}
      </div>

      <div>
        <button
          onClick={reRoll}
          className={
            allHeld && allValueSame
              ? "newGameButton"
              : allHeld && !allValueSame
                ? "noDisplay"
                : "rollDiceButton"
          }
        >
          {allHeld && allValueSame ? "New Game" : "Roll Dice"}
        </button>

        {allHeld && allValueSame && <Confetti width={width} height={height} />}
      </div>
    </main>
  );
}
