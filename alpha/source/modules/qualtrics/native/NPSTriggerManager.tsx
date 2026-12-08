// Module ID: 20304
// Function ID: 20305
// Name: NPSTriggerManager
// Dependencies: [20305, 5365, 11838, 6940, 2]

// Module 20304 (NPSTriggerManager)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5365 */;
import useKeyboardIsOpen from "useKeyboardIsOpen" /* 6940 */;
import isAlertOrActionSheetOpen from "isAlertOrActionSheetOpen" /* 11838 */;
import qualtrics_NPSTriggerManagerDefault from "qualtrics/NPSTriggerManager" /* 20305 */;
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
