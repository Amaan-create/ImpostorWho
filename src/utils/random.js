export const getRandomIndex = (length) => {
  return Math.floor(Math.random() * length);
};

export const getRandomExcept = (length, except) => {
  let index = getRandomIndex(length);
  while (index === except) {
    index = getRandomIndex(length);
  }
  return index;
};
