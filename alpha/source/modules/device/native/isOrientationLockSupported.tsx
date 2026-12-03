// Module ID: 9819
// Function ID: 9820
// Name: isOrientationLockSupported
// Dependencies: [5111, 1629, 2]
// Exports: default

// Module 9819 (isOrientationLockSupported)
import MetaQuestUtils from "MetaQuestUtils" /* 1629 */;
import DeviceUtils from "DeviceUtils" /* 5111 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/device/native/isOrientationLockSupported.tsx");

export default function isOrientationLockSupported() {
  const obj = DeviceUtils;
  let result = !obj.isIpadOS();
  obj.isIpadOS();
  if (result) {
    const tmpResult = MetaQuestUtils;
    result = !tmpResult.isMetaQuest();
  }
  if (result) {
    const tmpResult2 = DeviceUtils;
    result = tmpResult2.isOrientationLockSupported();
  }
  return result;
};
