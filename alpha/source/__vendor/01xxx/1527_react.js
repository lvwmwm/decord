// Module ID: 1527
// Function ID: 1528
// Name: react
// Dependencies: [19]
// Exports: useLazyValue

// Module 1527 (react)
import react from "react" /* 19 */;


export function useLazyValue(fn) {
  const ref = react.useRef(undefined);
  if (undefined === ref.current) {
    ref.current = fn();
  }
  return ref.current;
}
