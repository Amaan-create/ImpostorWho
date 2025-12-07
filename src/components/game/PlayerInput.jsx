import React, { useState } from "react";
import { useGameState, PHASES } from "../../hooks/useGameState.jsx";
import { useWordsState } from "../../hooks/useWords.js";

const PlayerInput = () => {
  const { players, setPlayers, genre, initRound } = useGameState();

  const { getRandomWordForGenre } = useWordsState();

  const [name, setName] = useState("");

  const addPlayer = () => {
    const trimmed = name.trim();
    if (!trimmed) return;

    // Prevent duplicate player names
    if (players.includes(trimmed)) {
      alert("This player already exists.");
      return;
    }

    setPlayers([...players, trimmed]);
    setName("");
  };

  const removePlayer = (indexToRemove) => {
    setPlayers(players.filter((_, idx) => idx !== indexToRemove));
  };

  const startRound = () => {
    if (players.length < 3) {
      alert("Minimum 3 players required.");
      return;
    }

    if (!genre) {
      alert("Genre missing. Please go back and select a genre.");
      return;
    }

    const selectedWord = getRandomWordForGenre(genre);
    initRound(selectedWord);
  };

  return (
    <div className="flex flex-col h-full gap-4">
      <h2 className="text-xl font-semibold text-[var(--color-primary)]">
        Enter Players
      </h2>

      {/* Input */}
      <div className="flex gap-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Player name"
          className="flex-1 rounded-xl px-3 py-2 text-sm outline-none border border-[var(--color-soft)] bg-white"
          onKeyDown={(e) => e.key === "Enter" && addPlayer()}
        />
        <button
          onClick={addPlayer}
          className="bg-[var(--color-primary)] text-white px-4 py-2 rounded-xl text-sm active:scale-95 transition"
        >
          Add
        </button>
      </div>

      {/* Player List */}
      <div className="flex-1 overflow-y-auto space-y-2">
        {players.map((player, index) => (
          <div
            key={index}
            className="bg-white rounded-xl flex items-center justify-between px-3 py-2 shadow"
          >
            <span className="text-sm font-medium">
              {index + 1}. {player}
            </span>
            <button
              onClick={() => removePlayer(index)}
              className="text-red-500 text-xs font-semibold"
            >
              remove
            </button>
          </div>
        ))}
      </div>

      {/* Start Button */}
      <button
        onClick={startRound}
        disabled={players.length < 3}
        className="bg-[var(--color-accent)] text-[var(--color-primary)] font-semibold py-3 rounded-[var(--radius-card)] shadow-md disabled:opacity-50 active:scale-95 transition"
      >
        Start Game
      </button>
    </div>
  );
};

export default PlayerInput;
