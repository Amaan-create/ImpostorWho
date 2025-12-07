import { useState } from "react";
import { WORDS } from "../data/words";

export const useWordsState = () => {
  const [usedWords, setUsedWords] = useState({});

  const getRandomWordForGenre = (genre) => {
    const all = WORDS[genre] || [];
    const used = usedWords[genre] || [];

    const usedWordsOnly = used.map((u) => u.word);
    const remaining = all.filter((w) => !usedWordsOnly.includes(w.word));

    let chosen;
    if (remaining.length === 0) {
      // Reset cycle for this genre
      chosen = all[Math.floor(Math.random() * all.length)];
      setUsedWords((prev) => ({
        ...prev,
        [genre]: [chosen],
      }));
    } else {
      chosen = remaining[Math.floor(Math.random() * remaining.length)];
      setUsedWords((prev) => ({
        ...prev,
        [genre]: [...(prev[genre] || []), chosen],
      }));
    }

    return chosen;
  };

  return { usedWords, getRandomWordForGenre };
};
