import { motion } from "framer-motion";
import { useGameState } from "../../hooks/useGameState";

const Result = () => {
  const { players, impostorIndex, currentWord, nextRoundSameGenre } =
    useGameState();

  return (
    <motion.div
      className="flex flex-col justify-center h-full items-center gap-6"
      initial={{ scale: 0.85 }}
      animate={{ scale: 1 }}
    >
      <div className="bg-white p-6 rounded-[var(--radius-card)] shadow-xl w-full text-center">
        <h2 className="text-red-600 text-xl font-bold">IMPOSTOR REVEALED 😱</h2>

        <p className="mt-3 text-lg font-semibold">{players[impostorIndex]}</p>

        <p className="mt-4 text-sm">Word was:</p>
        <p className="text-xl font-bold text-[var(--color-primary)]">
          {currentWord.word}
        </p>
      </div>

      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={nextRoundSameGenre}
        className="bg-[var(--color-accent)] py-3 w-full rounded-[var(--radius-card)] text-[var(--color-primary)] font-bold"
      >
        Play Again 🔁
      </motion.button>
    </motion.div>
  );
};

export default Result;
