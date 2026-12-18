// Module ID: 9930
// Function ID: 9931
// Name: isOrientationLockSupported
// Dependencies: [5201, 1631, 2]
// Exports: default

// Module 9930 (isOrientationLockSupported)
import MetaQuestUtils from "MetaQuestUtils" /* 1631 */;
import DeviceUtils from "DeviceUtils" /* 5201 */;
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
