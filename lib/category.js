
const CATEGORY_ARCADE = "Arcade";
const CATEGORY_STRATEGY = "Strategy";
const CATEGORY_PUZZLE = "Puzzle";
const CATEGORY_SPORTS = "Sports";
const CATEGORY_HORROR = "Horror";
const CATEGORY_ADVENTURE = "Adventure";
const CATEGORY_RACING = "Racing";
const CATEGORY_SIMULATION = "Simulation";

isCategory = (category) => {
  return [
    CATEGORY_ARCADE,
    CATEGORY_STRATEGY,
    CATEGORY_PUZZLE,
    CATEGORY_SPORTS,
    CATEGORY_HORROR,
    CATEGORY_ADVENTURE,
    CATEGORY_RACING,
    CATEGORY_SIMULATION
  ].includes(category);
};
