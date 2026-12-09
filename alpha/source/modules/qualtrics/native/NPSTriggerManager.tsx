// Module ID: 20363
// Function ID: 20364
// Name: NPSTriggerManager
// Dependencies: [20364, 5379, 11872, 6954, 2]

// Module 20363 (NPSTriggerManager)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5379 */;
import useKeyboardIsOpen from "useKeyboardIsOpen" /* 6954 */;
import isAlertOrActionSheetOpen from "isAlertOrActionSheetOpen" /* 11872 */;
import qualtrics_NPSTriggerManagerDefault from "qualtrics/NPSTriggerManager" /* 20364 */;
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
