// Module ID: 1542
// Function ID: 1543
// Name: ThemeProvider
// Dependencies: [19, 21, 1543]
// Exports: ThemeProvider

// Module 1542 (ThemeProvider)
import Fragment from "Fragment" /* 21 */;
import react2 from "react" /* 1543 */;
import react from "react" /* 19 */;

const jsx = Fragment.jsx;

export function ThemeProvider(arg0) {
  let children;
  let value;
  ({ value, children } = arg0);
  return jsx(react2.ThemeContext.Provider, { value, children });
}
