// Module ID: 20640
// Function ID: 20641
// Name: NPSTriggerManager
// Dependencies: [20641, 5481, 12024, 7064, 2]

// Module 20640 (NPSTriggerManager)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5481 */;
import useKeyboardIsOpen from "useKeyboardIsOpen" /* 7064 */;
import isAlertOrActionSheetOpen from "isAlertOrActionSheetOpen" /* 12024 */;
import qualtrics_NPSTriggerManagerDefault from "qualtrics/NPSTriggerManager" /* 20641 */;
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
