// Module ID: 7348
// Function ID: 7349
// Name: react
// Dependencies: [19, 7342]
// Exports: useCardAnimation

// Module 7348 (react)
import react2 from "react" /* 7342 */;
import react from "react" /* 19 */;


export function useCardAnimation() {
  const context = react.useContext(react2.CardAnimationContext);
  if (undefined === context) {
    const _Error = Error;
    const self = this;
    const self2 = this;
    const error = new Error("Couldn't find values for card animation. Are you inside a screen in Stack?");
    throw error;
  } else {
    return context;
  }
}
