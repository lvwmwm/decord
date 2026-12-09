// Module ID: 20280
// Function ID: 20281
// Name: NPSTriggerManager
// Dependencies: [20281, 5362, 11829, 6937, 2]

// Module 20280 (NPSTriggerManager)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5362 */;
import useKeyboardIsOpen from "useKeyboardIsOpen" /* 6937 */;
import isAlertOrActionSheetOpen from "isAlertOrActionSheetOpen" /* 11829 */;
import qualtrics_NPSTriggerManagerDefault from "qualtrics/NPSTriggerManager" /* 20281 */;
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
