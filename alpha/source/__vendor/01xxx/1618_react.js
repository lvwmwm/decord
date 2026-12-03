// Module ID: 1618
// Function ID: 1619
// Name: react
// Dependencies: [19, 1580]
// Exports: useDeepStableValue

// Module 1618 (react)
import equalDefault from "equal" /* 1580 */;
import react from "react" /* 19 */;


export function useDeepStableValue(current) {
  const ref = react.useRef(current);
  if (!equalDefault(ref.current, current)) {
    ref.current = current;
  }
  return ref.current;
}
