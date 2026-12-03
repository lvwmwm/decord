// Module ID: 1624
// Function ID: 1625
// Name: react
// Dependencies: [19, 1615]
// Exports: useLocale

// Module 1624 (react)
import react2 from "react" /* 1615 */;
import react from "react" /* 19 */;


export function useLocale() {
  const context = react.useContext(react2.LocaleDirContext);
  if (undefined === context) {
    const _Error = Error;
    const self = this;
    const self2 = this;
    const error = new Error("Couldn't determine the text direction. Is your component inside NavigationContainer?");
    throw error;
  } else {
    return { direction: context };
  }
}
