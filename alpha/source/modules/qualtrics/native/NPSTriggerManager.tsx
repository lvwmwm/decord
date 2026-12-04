// Module ID: 20471
// Function ID: 20472
// Name: NPSTriggerManager
// Dependencies: [20472, 5394, 11738, 6961, 2]

// Module 20471 (NPSTriggerManager)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5394 */;
import useKeyboardIsOpen from "useKeyboardIsOpen" /* 6961 */;
import isAlertOrActionSheetOpen from "isAlertOrActionSheetOpen" /* 11738 */;
import qualtrics_NPSTriggerManagerDefault from "qualtrics/NPSTriggerManager" /* 20472 */;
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
