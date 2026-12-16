// Module ID: 20635
// Function ID: 20636
// Name: NPSTriggerManager
// Dependencies: [20636, 5481, 12022, 7064, 2]

// Module 20635 (NPSTriggerManager)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5481 */;
import useKeyboardIsOpen from "useKeyboardIsOpen" /* 7064 */;
import isAlertOrActionSheetOpen from "isAlertOrActionSheetOpen" /* 12022 */;
import qualtrics_NPSTriggerManagerDefault from "qualtrics/NPSTriggerManager" /* 20636 */;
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
