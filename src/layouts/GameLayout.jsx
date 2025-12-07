import React from "react";
import BurgerMenu from "../components/ui/BurgerMenu.jsx";
import GenreSelect from "../components/game/GenreSelect.jsx";
import PlayerInput from "../components/game/PlayerInput.jsx";
import RevealWord from "../components/game/RevealWord.jsx";
import Discussion from "../components/game/Discussion.jsx";
import Result from "../components/game/Result.jsx";
import { useGameState, PHASES } from "../hooks/useGameState.jsx";

const GameLayout = () => {
  const { phase } = useGameState();

  const renderPhase = () => {
    switch (phase) {
      case PHASES.GENRE:
        return <GenreSelect />;
      case PHASES.PLAYERS:
        return <PlayerInput />;
      case PHASES.REVEAL:
        return <RevealWord />;
      case PHASES.DISCUSSION:
        return <Discussion />;
      case PHASES.RESULT:
        return <Result />;
      default:
        return <GenreSelect />;
    }
  };

  return (
    <div className="min-h-screen w-full flex justify-center items-center bg-[var(--color-soft)]">
      <div className="w-full max-w-md h-screen bg-[var(--color-highlight)] rounded-none md:rounded-[var(--radius-card)] shadow-lg flex flex-col overflow-hidden">
        {/* Header */}
        <header className="flex items-center justify-between px-4 py-3 bg-[var(--color-primary)] text-white">
          <h1 className="text-lg font-semibold tracking-wide">
            Better ImpostorWho
          </h1>
          <BurgerMenu />
        </header>

        {/* Content */}
        <main className="flex-1 bg-[var(--color-soft)] p-4 overflow-y-auto">
          {renderPhase()}
        </main>
      </div>
    </div>
  );
};

export default GameLayout;
