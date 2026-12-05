// Module ID: 5103
// Function ID: 5104
// Name: react
// Dependencies: [19, 5102]
// Exports: useShallow

// Module 5103 (react)
import _slicedToArray from "_slicedToArray" /* 5102 */;
import react from "react" /* 19 */;


export function useShallow(arg0) {
  let closure_0 = arg0;
  const ref = react.useRef(undefined);
  return (arg0) => {
    let current = closure_0(arg0);
    const obj = _slicedToArray;
    if (obj.shallow(ref.current, current)) {
      current = tmp.current;
    } else {
      ref.current = current;
    }
    return current;
  };
}
