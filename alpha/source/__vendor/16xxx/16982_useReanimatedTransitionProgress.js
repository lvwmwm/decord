// Module ID: 16982
// Function ID: 16983
// Name: useReanimatedTransitionProgress
// Dependencies: [19, 16980]
// Exports: default

// Module 16982 (useReanimatedTransitionProgress)
import reactDefault from "react" /* 16980 */;
import react from "react" /* 19 */;


export default function useReanimatedTransitionProgress() {
  const context = react.useContext(reactDefault);
  if (undefined === context) {
    const _Error = Error;
    const self = this;
    const self2 = this;
    const error = new Error("Couldn't find values for reanimated transition progress. Are you inside a screen in Native Stack?");
    throw error;
  } else {
    return context;
  }
};
