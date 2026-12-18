// Module ID: 20715
// Function ID: 20716
// Name: NPSTriggerManager
// Dependencies: [20716, 5472, 12065, 7089, 2]

// Module 20715 (NPSTriggerManager)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5472 */;
import useKeyboardIsOpen from "useKeyboardIsOpen" /* 7089 */;
import isAlertOrActionSheetOpen from "isAlertOrActionSheetOpen" /* 12065 */;
import qualtrics_NPSTriggerManagerDefault from "qualtrics/NPSTriggerManager" /* 20716 */;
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
