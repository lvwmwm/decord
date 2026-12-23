// Module ID: 10121
// Function ID: 10122
// Name: isOrientationLockSupported
// Dependencies: [5353, 1634, 2]
// Exports: default

// Module 10121 (isOrientationLockSupported)
import MetaQuestUtils from "MetaQuestUtils" /* 1634 */;
import DeviceUtils from "DeviceUtils" /* 5353 */;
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
