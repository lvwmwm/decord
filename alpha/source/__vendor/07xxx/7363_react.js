// Module ID: 7363
// Function ID: 7364
// Name: react
// Dependencies: [19, 7357]
// Exports: useCardAnimation

// Module 7363 (react)
import react2 from "react" /* 7357 */;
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
