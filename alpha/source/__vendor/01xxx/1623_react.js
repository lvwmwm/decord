// Module ID: 1623
// Function ID: 1624
// Name: react
// Dependencies: [19, 1585]
// Exports: useDeepStableValue

// Module 1623 (react)
import equalDefault from "equal" /* 1585 */;
import react from "react" /* 19 */;


export function useDeepStableValue(current) {
  const ref = react.useRef(current);
  if (!equalDefault(ref.current, current)) {
    ref.current = current;
  }
  return ref.current;
}
