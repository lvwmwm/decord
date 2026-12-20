// Module ID: 19426
// Function ID: 19427
// Name: useConjurePublishRemix
// Dependencies: [32, 19, 10953, 2]
// Exports: default

// Module 19426 (useConjurePublishRemix)
import useConjureSharingModeDefault from "useConjureSharingMode" /* 10953 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/publish/useConjurePublishRemix.tsx");

export default function useConjurePublishRemix(arg0) {
  let first;
  let tmp4;
  const tmp = useConjureSharingModeDefault(arg0, { loadShareLinks: false });
  [first, tmp4] = react.useState(null);
  const access = tmp.access;
  let canChange = tmp.canChange;
  const changeMode = tmp.changeMode;
  const items = [first, access, canChange, changeMode];
  const callback = react.useCallback(() => {
    if (null != first) {
      if (first !== access) {
        let resolved;
        const tmp3 = canChange;
        if (tmp3) {
          resolved = changeMode(tmp);
        }
        return resolved;
      }
    }
    resolved = Promise.resolve(true);
  }, items);
  if (first == null) {
    first = access;
  }
  const obj = { value: first, setValue: tmp4, canChange, save: callback };
  if (canChange) {
    canChange = !tmp.changing;
  }
  return obj;
};
