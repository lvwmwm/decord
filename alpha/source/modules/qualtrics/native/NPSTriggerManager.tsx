// Module ID: 20442
// Function ID: 20443
// Name: NPSTriggerManager
// Dependencies: [20443, 5417, 11928, 6993, 2]

// Module 20442 (NPSTriggerManager)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5417 */;
import useKeyboardIsOpen from "useKeyboardIsOpen" /* 6993 */;
import isAlertOrActionSheetOpen from "isAlertOrActionSheetOpen" /* 11928 */;
import qualtrics_NPSTriggerManagerDefault from "qualtrics/NPSTriggerManager" /* 20443 */;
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
