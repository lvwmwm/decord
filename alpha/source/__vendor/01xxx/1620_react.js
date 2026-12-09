// Module ID: 1620
// Function ID: 1621
// Name: react
// Dependencies: [19, 1582]
// Exports: useDeepStableValue

// Module 1620 (react)
import equalDefault from "equal" /* 1582 */;
import react from "react" /* 19 */;


export function useDeepStableValue(current) {
  const ref = react.useRef(current);
  if (!equalDefault(ref.current, current)) {
    ref.current = current;
  }
  return ref.current;
}
