import { useGame } from "./GameContext";
/** Shows the user information about the game and allows them to restart */
export default function GameEnd() {
  // TODO: tell the user the final guess and how many tries it took
  const { guess, tries, restart } = useGame();
  // TODO: restart the game when user clicks the button

  return (
    <>
      <h1>🎉 Yay 🎉</h1>
      <p>
        I guessed your number, {guess}, in {tries} tries!
      </p>
      <form action={restart}>
        <button>Play again?</button>
      </form>
    </>
  );
}
