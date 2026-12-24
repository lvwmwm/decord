// Module ID: 20799
// Function ID: 20800
// Name: NPSTriggerManager
// Dependencies: [20800, 5541, 12376, 7157, 2]

// Module 20799 (NPSTriggerManager)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5541 */;
import useKeyboardIsOpen from "useKeyboardIsOpen" /* 7157 */;
import isAlertOrActionSheetOpen from "isAlertOrActionSheetOpen" /* 12376 */;
import qualtrics_NPSTriggerManagerDefault from "qualtrics/NPSTriggerManager" /* 20800 */;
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
