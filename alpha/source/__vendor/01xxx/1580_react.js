// Module ID: 1580
// Function ID: 1581
// Name: react
// Dependencies: [19, 1545]
// Exports: useTheme

// Module 1580 (react)
import react2 from "react" /* 1545 */;
import react from "react" /* 19 */;


export function useTheme() {
  const context = react.useContext(react2.ThemeContext);
  if (null == context) {
    const _Error = Error;
    const self = this;
    const self2 = this;
    const error = new Error("Couldn't find a theme. Is your component inside NavigationContainer or does it have a theme?");
    throw error;
  } else {
    return context;
  }
}
