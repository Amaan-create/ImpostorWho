import React, { createContext, useContext, useState } from "react";
import { getRandomIndex, getRandomExcept } from "../utils/random";

export const PHASES = {
  GENRE: "GENRE",
  PLAYERS: "PLAYERS",
  REVEAL: "REVEAL",
  DISCUSSION: "DISCUSSION",
  RESULT: "RESULT",
};

const GameContext = createContext(null);

export const GameProvider = ({ children }) => {
  const [phase, setPhase] = useState(PHASES.GENRE);
  const [genre, setGenre] = useState(null);
  const [players, setPlayers] = useState([]);
  const [impostorIndex, setImpostorIndex] = useState(null);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [discussionStarterIndex, setDiscussionStarterIndex] = useState(null);
  const [currentWord, setCurrentWord] = useState(null);

  // Starts a new round
  const initRound = (selectedWord) => {
    const impostor = getRandomIndex(players.length);
    const starter = getRandomExcept(players.length, impostor);

    setImpostorIndex(impostor);
    setDiscussionStarterIndex(starter);
    setCurrentPlayerIndex(0);
    setCurrentWord(selectedWord);
    setPhase(PHASES.REVEAL);
  };

  const moveToNextPlayer = () => {
    if (currentPlayerIndex + 1 >= players.length) {
      setPhase(PHASES.DISCUSSION);
    } else {
      setCurrentPlayerIndex((prev) => prev + 1);
    }
  };

  const revealResult = () => {
    setPhase(PHASES.RESULT);
  };

  const nextRoundSameGenre = () => {
    setCurrentPlayerIndex(0);
    setImpostorIndex(null);
    setDiscussionStarterIndex(null);
    setCurrentWord(null);
    setPhase(PHASES.PLAYERS);
  };

  const resetGame = () => {
    setPhase(PHASES.GENRE);
    setGenre(null);
    setPlayers([]);
    setCurrentPlayerIndex(0);
    setImpostorIndex(null);
    setDiscussionStarterIndex(null);
    setCurrentWord(null);
  };

  return (
    <GameContext.Provider
      value={{
        phase,
        setPhase,
        genre,
        setGenre,
        players,
        setPlayers,
        impostorIndex,
        discussionStarterIndex,
        currentPlayerIndex,
        currentWord,
        initRound,
        moveToNextPlayer,
        revealResult,
        nextRoundSameGenre,
        resetGame,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGameState = () => {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGameState must be wrapped in GameProvider");
  return ctx;
};
