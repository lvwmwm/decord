// Module ID: 10019
// Function ID: 10020
// Name: isOrientationLockSupported
// Dependencies: [5272, 1633, 2]
// Exports: default

// Module 10019 (isOrientationLockSupported)
import MetaQuestUtils from "MetaQuestUtils" /* 1633 */;
import DeviceUtils from "DeviceUtils" /* 5272 */;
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
