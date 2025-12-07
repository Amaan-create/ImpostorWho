import React from "react";
import loaderImg from "../../assets/loader.png";

const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <img
        src={loaderImg}
        alt="Loading..."
        className="w-40 h-40 object-contain animate-pulse"
      />
      <p className="text-xs text-[var(--color-highlight)] tracking-wide">
        PLacements soon...
      </p>
    </div>
  );
};

export default Loader;
