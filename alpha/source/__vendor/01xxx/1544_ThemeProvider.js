// Module ID: 1544
// Function ID: 1545
// Name: ThemeProvider
// Dependencies: [19, 21, 1545]
// Exports: ThemeProvider

// Module 1544 (ThemeProvider)
import Fragment from "Fragment" /* 21 */;
import react2 from "react" /* 1545 */;
import react from "react" /* 19 */;

const jsx = Fragment.jsx;

export function ThemeProvider(arg0) {
  let children;
  let value;
  ({ value, children } = arg0);
  return jsx(react2.ThemeContext.Provider, { value, children });
}
