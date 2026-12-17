// Module ID: 20669
// Function ID: 20670
// Name: NPSTriggerManager
// Dependencies: [20670, 5487, 12035, 7079, 2]

// Module 20669 (NPSTriggerManager)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5487 */;
import useKeyboardIsOpen from "useKeyboardIsOpen" /* 7079 */;
import isAlertOrActionSheetOpen from "isAlertOrActionSheetOpen" /* 12035 */;
import qualtrics_NPSTriggerManagerDefault from "qualtrics/NPSTriggerManager" /* 20670 */;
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
