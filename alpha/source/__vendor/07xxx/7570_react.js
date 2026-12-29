// Module ID: 7570
// Function ID: 7571
// Name: react
// Dependencies: [19, 7543]
// Exports: useGestureHandlerRef

// Module 7570 (react)
import react2 from "react" /* 7543 */;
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
