// Module ID: 5105
// Function ID: 5106
// Name: react
// Dependencies: [19, 5104]
// Exports: useShallow

// Module 5105 (react)
import _slicedToArray from "_slicedToArray" /* 5104 */;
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
