// Module ID: 20289
// Function ID: 20290
// Name: NPSTriggerManager
// Dependencies: [20290, 5364, 11831, 6939, 2]

// Module 20289 (NPSTriggerManager)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5364 */;
import useKeyboardIsOpen from "useKeyboardIsOpen" /* 6939 */;
import isAlertOrActionSheetOpen from "isAlertOrActionSheetOpen" /* 11831 */;
import qualtrics_NPSTriggerManagerDefault from "qualtrics/NPSTriggerManager" /* 20290 */;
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
