// Module ID: 9877
// Function ID: 9878
// Name: isOrientationLockSupported
// Dependencies: [5161, 1631, 2]
// Exports: default

// Module 9877 (isOrientationLockSupported)
import MetaQuestUtils from "MetaQuestUtils" /* 1631 */;
import DeviceUtils from "DeviceUtils" /* 5161 */;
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
