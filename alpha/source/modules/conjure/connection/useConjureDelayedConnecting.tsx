// Module ID: 19748
// Function ID: 19749
// Name: useConjureDelayedConnecting
// Dependencies: [32, 19, 2]
// Exports: default

// Module 19748 (useConjureDelayedConnecting)
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/connection/useConjureDelayedConnecting.tsx");

export default function useConjureDelayedConnecting(arg0) {
  let closure_0 = arg0;
  const tmp = _slicedToArray(react.useState(false), 2);
  let closure_1 = tmp3;
  const first = tmp[0];
  const tmp4 = _slicedToArray(react.useState(arg0), 2);
  const obj = react;
  if (tmp4[0] !== arg0) {
    tmp4[1](arg0);
    if ("connecting" !== arg0) {
      tmp[1](false);
    }
  }
  const items = [arg0];
  const effect = obj.useEffect(() => {
    let timeout;
    if ("connecting" === timeout) {
      const _setTimeout = setTimeout;
      timeout = setTimeout(() => closure_1_1(true), 1500);
      return () => clearTimeout(closure_0);
    }
  }, items);
  return "connecting" === arg0 && first;
};
