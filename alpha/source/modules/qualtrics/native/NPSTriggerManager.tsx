// Module ID: 20671
// Function ID: 20672
// Name: NPSTriggerManager
// Dependencies: [20672, 5444, 12217, 7061, 2]

// Module 20671 (NPSTriggerManager)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5444 */;
import useKeyboardIsOpen from "useKeyboardIsOpen" /* 7061 */;
import isAlertOrActionSheetOpen from "isAlertOrActionSheetOpen" /* 12217 */;
import qualtrics_NPSTriggerManagerDefault from "qualtrics/NPSTriggerManager" /* 20672 */;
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
