// Module ID: 7349
// Function ID: 7350
// Name: react
// Dependencies: [19, 7322]
// Exports: useGestureHandlerRef

// Module 7349 (react)
import react2 from "react" /* 7322 */;
import react from "react" /* 19 */;


export function useGestureHandlerRef() {
  const context = react.useContext(react2.GestureHandlerRefContext);
  if (undefined === context) {
    const _Error = Error;
    const self = this;
    const self2 = this;
    const error = new Error("Couldn't find a ref for gesture handler. Are you inside a screen in Stack?");
    throw error;
  } else {
    return context;
  }
}
