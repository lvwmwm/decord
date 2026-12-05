// Module ID: 20240
// Function ID: 20241
// Name: NPSTriggerManager
// Dependencies: [20241, 5362, 11792, 6936, 2]

// Module 20240 (NPSTriggerManager)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5362 */;
import useKeyboardIsOpen from "useKeyboardIsOpen" /* 6936 */;
import isAlertOrActionSheetOpen from "isAlertOrActionSheetOpen" /* 11792 */;
import qualtrics_NPSTriggerManagerDefault from "qualtrics/NPSTriggerManager" /* 20241 */;
import size from "module_2" /* 2 */;

let obj = {
  isPlatformBusy() {
    const obj = NavigationRouteUtils;
    let isModalOpenResult = obj.isModalOpen();
    if (!isModalOpenResult) {
      const tmpResult = isAlertOrActionSheetOpen;
      isModalOpenResult = tmpResult.isAlertOrActionSheetOpen(null);
    }
    if (!isModalOpenResult) {
      const tmpResult2 = useKeyboardIsOpen;
      isModalOpenResult = tmpResult2.getKeyboardIsOpen({ includeCustomKeyboard: true });
    }
    return isModalOpenResult;
  }
};
const tmp2 = new qualtrics_NPSTriggerManagerDefault(obj);
const result = size.fileFinishedImporting("modules/qualtrics/native/NPSTriggerManager.tsx");

export default tmp2;
