import { motion } from "framer-motion";
import { useState } from "react";
import { useGameState } from "../../hooks/useGameState";

const RevealWord = () => {
  const {
    players,
    currentPlayerIndex,
    impostorIndex,
    currentWord,
    moveToNextPlayer,
  } = useGameState();

  const [revealed, setRevealed] = useState(false);

  const currentPlayer = players[currentPlayerIndex];
  const isImpostor = currentPlayerIndex === impostorIndex;

  return (
    <div className="flex flex-col h-full items-center justify-center gap-6">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-xl font-bold text-[var(--color-primary)]"
      >
        {currentPlayer}'s Turn
      </motion.h2>

      {/* Reveal Card */}
      <motion.div
        className="w-full"
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
      >
        {!revealed ? (
          <button
            onClick={() => setRevealed(true)}
            className="bg-[var(--color-accent)] w-full py-10 rounded-[var(--radius-card)]
                       shadow-xl text-xl font-bold text-[var(--color-primary)]
                       active:scale-95 transition"
          >
            Tap to Reveal 👀
          </button>
        ) : (
          <motion.div
            initial={{ rotateY: 90 }}
            animate={{ rotateY: 0 }}
            transition={{ duration: 0.4 }}
            className={`bg-white rounded-[var(--radius-card)] p-6 text-center shadow-lg ${
              isImpostor
                ? "border-4 border-red-400"
                : "border-4 border-green-400"
            }`}
          >
            {isImpostor ? (
              <>
                <h3 className="text-xl text-red-600 font-bold">
                  YOU ARE THE IMPOSTOR 😈
                </h3>
                <p className="mt-3 text-sm">Hint:</p>
                <p className="font-semibold">{currentWord.hint}</p>
              </>
            ) : (
              <>
                <h3 className="text-lg text-green-600 font-bold">
                  YOUR WORD ✅
                </h3>
                <p className="mt-3 text-2xl font-bold text-[var(--color-primary)]">
                  {currentWord.word}
                </p>
              </>
            )}
          </motion.div>
        )}
      </motion.div>

      {revealed && (
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            setRevealed(false);
            moveToNextPlayer();
          }}
          className="bg-[var(--color-primary)] text-white py-3 w-full rounded-[var(--radius-card)] font-semibold"
        >
          Next Player 👉
        </motion.button>
      )}
    </div>
  );
};

export default RevealWord;
