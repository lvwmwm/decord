// Module ID: 1529
// Function ID: 1530
// Name: react
// Dependencies: [19]
// Exports: useLazyValue

// Module 1529 (react)
import react from "react" /* 19 */;


export function useLazyValue(fn) {
  const ref = react.useRef(undefined);
  if (undefined === ref.current) {
    ref.current = fn();
  }
  return ref.current;
}
