// Module ID: 18609
// Function ID: 18610
// Name: useOrientationLock
// Dependencies: [19, 5256, 1633, 7392, 9056, 2]
// Exports: default

// Module 18609 (useOrientationLock)
import DeviceUtils from "DeviceUtils" /* 5256 */;
import useWideAuthViewDefault from "useWideAuthView" /* 7392 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let tmp;
const MetaQuestUtils = tmp(1633);
const DeviceOrientation = tmp(9056);
let result = size.fileFinishedImporting("modules/auth/native/useOrientationLock.tsx");

export default function usePortraitOrientationOnly() {
  let tmp = useWideAuthViewDefault();
  let closure_0 = tmp;
  const items = [tmp];
  const effect = react.useEffect(() => {
    let tmp = require;
    let obj = DeviceUtils;
    let tmp4 = !obj.isIpadOS();
    obj.isIpadOS();
    if (tmp4) {
      const tmpResult = MetaQuestUtils;
      tmp4 = !tmpResult.isMetaQuest();
    }
    if (tmp4) {
      tmp4 = !closure_0;
    }
    closure_0 = tmp4;
    if (closure_0) {
      const tmpResult2 = DeviceOrientation;
      tmpResult2.lockOrientation("PORTRAIT", false);
    }
    return () => {
      const tmp = closure_0;
      if (tmp) {
        const obj = closure_2_0(closure_2_2[4]);
        const result = obj.restoreDefaultOrientation();
      }
    };
  }, items);
};
