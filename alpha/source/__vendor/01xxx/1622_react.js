// Module ID: 1622
// Function ID: 1623
// Name: react
// Dependencies: [19, 1584]
// Exports: useDeepStableValue

// Module 1622 (react)
import equalDefault from "equal" /* 1584 */;
import react from "react" /* 19 */;


export function useDeepStableValue(current) {
  const ref = react.useRef(current);
  if (!equalDefault(ref.current, current)) {
    ref.current = current;
  }
  return ref.current;
}
