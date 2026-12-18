// Module ID: 10035
// Function ID: 10036
// Name: isOrientationLockSupported
// Dependencies: [5284, 1633, 2]
// Exports: default

// Module 10035 (isOrientationLockSupported)
import MetaQuestUtils from "MetaQuestUtils" /* 1633 */;
import DeviceUtils from "DeviceUtils" /* 5284 */;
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
