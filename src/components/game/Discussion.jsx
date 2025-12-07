import React from "react";
import { useGameState } from "../../hooks/useGameState.jsx";

const Discussion = () => {
  const { players, discussionStarterIndex, revealResult } = useGameState();

  return (
    <div className="flex flex-col justify-center items-center h-full gap-8">
      <div className="bg-white rounded-[var(--radius-card)] p-6 shadow-lg text-center w-full">
        <h2 className="text-xl font-semibold text-[var(--color-primary)]">
          Discussion Starter
        </h2>
        <p className="mt-4 text-lg font-bold text-green-600">
          {players[discussionStarterIndex]}
        </p>
        <p className="text-sm mt-2 text-gray-600">starts the conversation.</p>
      </div>

      <button
        onClick={revealResult}
        className="bg-[var(--color-accent)] w-full py-3 rounded-[var(--radius-card)] text-[var(--color-primary)] font-semibold"
      >
        Reveal Impostor
      </button>
    </div>
  );
};

export default Discussion;
