import React, { useEffect, useState } from "react";
import GameLayout from "./layouts/GameLayout.jsx";
import Loader from "./components/ui/Loader.jsx";
import { GameProvider } from "./hooks/useGameState.jsx";

function App() {
  const [showLoader, setShowLoader] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowLoader(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (showLoader) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-[var(--color-primary)]">
        <Loader />
      </div>
    );
  }

  return (
    <GameProvider>
      <GameLayout />
    </GameProvider>
  );
}

export default App;
