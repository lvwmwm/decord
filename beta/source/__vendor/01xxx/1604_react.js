// Module ID: 1604
// Function ID: 1605
// Name: react
// Dependencies: [19, 1579]
// Exports: usePreventRemoveContext

// Module 1604 (react)
import react2 from "react" /* 1579 */;
import react from "react" /* 19 */;


export function usePreventRemoveContext() {
  const context = react.useContext(react2.PreventRemoveContext);
  if (null == context) {
    const _Error = Error;
    const self = this;
    const self2 = this;
    const error = new Error("Couldn't find the prevent remove context. Is your component inside NavigationContent?");
    throw error;
  } else {
    return context;
  }
}
