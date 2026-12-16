// Module ID: 10009
// Function ID: 10010
// Name: isOrientationLockSupported
// Dependencies: [5267, 1632, 2]
// Exports: default

// Module 10009 (isOrientationLockSupported)
import MetaQuestUtils from "MetaQuestUtils" /* 1632 */;
import DeviceUtils from "DeviceUtils" /* 5267 */;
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
