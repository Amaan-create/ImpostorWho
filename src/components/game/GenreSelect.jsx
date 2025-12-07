import { motion } from "framer-motion";
import { useGameState, PHASES } from "../../hooks/useGameState.jsx";

// ✅ IDs now match WORDS keys exactly
const genres = [
  { id: "Movies", label: "🎬 Movies" },
  { id: "Food", label: "🍕 Food" },
  { id: "FamousAhh", label: "💻 FamousAhh" },
  { id: "Miscellaneous", label: "🌍 Miscellaneous" },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { y: 16, opacity: 0 },
  show: { y: 0, opacity: 1 },
};

const GenreSelect = () => {
  const { setGenre, setPhase } = useGameState();

  const chooseGenre = (id) => {
    setGenre(id);
    setPhase(PHASES.PLAYERS);
  };

  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={container}
      className="flex flex-col gap-4 h-full"
    >
      {/* Title */}
      <motion.h2
        variants={item}
        className="text-xl font-bold text-[var(--color-primary)]"
      >
        Choose a Genre ✨
      </motion.h2>

      {/* Subtext */}
      <motion.p variants={item} className="text-xs text-gray-600 -mt-2">
        One of you won’t know the word.
      </motion.p>

      {/* Grid */}
      <motion.div variants={container} className="grid grid-cols-2 gap-3 mt-2">
        {genres.map((g) => (
          <motion.button
            key={g.id}
            variants={item}
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.03 }}
            onClick={() => chooseGenre(g.id)}
            className="
              bg-white
              text-[var(--color-primary)]
              font-semibold text-sm
              rounded-[var(--radius-card)]
              py-4
              shadow-lg
              border-2 border-[var(--color-accent)]
              transition
              active:shadow-md
              focus:outline-none
            "
            aria-label={`Choose ${g.label}`}
          >
            {g.label}
          </motion.button>
        ))}
      </motion.div>

      {/* Footer */}
      <motion.p
        variants={item}
        className="mt-auto text-[10px] text-center text-gray-400 tracking-wide"
      >
        Property of LFHQ.
      </motion.p>
    </motion.div>
  );
};

export default GenreSelect;
