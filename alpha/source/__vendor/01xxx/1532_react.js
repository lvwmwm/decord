// Module ID: 1532
// Function ID: 1533
// Name: react
// Dependencies: [19]
// Exports: useLazyValue

// Module 1532 (react)
import react from "react" /* 19 */;


export function useLazyValue(fn) {
  const ref = react.useRef(undefined);
  if (undefined === ref.current) {
    ref.current = fn();
  }
  return ref.current;
}
