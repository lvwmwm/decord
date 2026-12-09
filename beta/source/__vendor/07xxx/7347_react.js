// Module ID: 7347
// Function ID: 7348
// Name: react
// Dependencies: [19, 7320]
// Exports: useGestureHandlerRef

// Module 7347 (react)
import react2 from "react" /* 7320 */;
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
