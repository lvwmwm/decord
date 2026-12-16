// Module ID: 1621
// Function ID: 1622
// Name: react
// Dependencies: [19, 1583]
// Exports: useDeepStableValue

// Module 1621 (react)
import equalDefault from "equal" /* 1583 */;
import react from "react" /* 19 */;


export function useDeepStableValue(current) {
  const ref = react.useRef(current);
  if (!equalDefault(ref.current, current)) {
    ref.current = current;
  }
  return ref.current;
}
