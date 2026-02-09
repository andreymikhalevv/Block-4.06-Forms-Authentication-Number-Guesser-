import { createContext, useContext, useState } from "react";
const GameContext = createContext();

/** Manages state for a number guessing game. */
export function GameProvider({ children }) {
  const [min, setMin] = useState(0);
  const [max, setMax] = useState();
  const [guess, setGuess] = useState();
  const [tries, setTries] = useState(1);
  const [phase, setPhase] = useState("START");

  // Starts a new game with the provided max number
  const start = (max) => {
    setMin(0);
    setMax(max);
    setGuess(Math.floor(max / 2));
    setTries(1);
    setPhase("PLAY");
  };

  // Goes back to game start
  const restart = () => setPhase("START");

  // Handles the user's response to the current guess
  const updateGuess = (response) => {
    if (response === "correct") {
      setPhase("END");
    } else if (response === "lower") {
      setMax(guess);
      setGuess(Math.floor((min + (guess - 1)) / 2));
      setTries(tries + 1);
    } else {
      setMin(guess);
      setGuess(Math.floor((guess + 1 + max) / 2));
      setTries(tries + 1);
    }
  };

  // TODO: provide the correct context!
  const value = {
    phase,
    min,
    max,
    guess,
    tries,
    start,
    restart,
    updateGuess,
  };
  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) throw Error("useGuess must be used within a GuessProvider");
  return context;
}
