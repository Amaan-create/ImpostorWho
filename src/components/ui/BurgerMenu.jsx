import { motion } from "framer-motion";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faRedo,
  faLayerGroup,
  faTimes,
} from "@fortawesome/free-solid-svg-icons";
import { useGameState, PHASES } from "../../hooks/useGameState";

const BurgerMenu = () => {
  const [open, setOpen] = useState(false);
  const { resetGame, setPhase } = useGameState();

  return (
    <>
      <button
        className="p-2 rounded-full bg-[var(--color-accent)] text-[var(--color-primary)] active:scale-95 transition"
        onClick={() => setOpen(true)}
      >
        <FontAwesomeIcon icon={faBars} />
      </button>

      {open && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/40 z-40"
            onClick={() => setOpen(false)}
          />

          {/* Slide panel */}
          <motion.div
            initial={{ x: 280 }}
            animate={{ x: 0 }}
            exit={{ x: 280 }}
            className="fixed top-0 right-0 h-full w-64 bg-[var(--color-highlight)] shadow-2xl z-50 p-5 flex flex-col"
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-bold text-lg text-[var(--color-primary)]">
                सूची
              </h2>
              <button
                onClick={() => setOpen(false)}
                className="text-[var(--color-primary)]"
              >
                <FontAwesomeIcon icon={faTimes} />
              </button>
            </div>

            <button
              onClick={() => {
                setPhase(PHASES.GENRE);
                setOpen(false);
              }}
              className="flex items-center gap-3 px-3 py-3 rounded-xl text-[var(--color-primary)]
                         hover:bg-[var(--color-soft)] font-medium"
            >
              <FontAwesomeIcon icon={faLayerGroup} />
              Change Genre
            </button>

            <button
              onClick={() => {
                resetGame();
                setOpen(false);
              }}
              className="flex items-center gap-3 px-3 py-3 rounded-xl text-[var(--color-primary)]
                         hover:bg-[var(--color-soft)] font-medium"
            >
              <FontAwesomeIcon icon={faRedo} />
              Reset Game
            </button>

            <div className="mt-auto">
              <button
                onClick={() => setOpen(false)}
                className="bg-[var(--color-primary)] text-white w-full py-2 rounded-xl font-semibold"
              >
                Close
              </button>
            </div>
          </motion.div>
        </>
      )}
    </>
  );
};

export default BurgerMenu;
