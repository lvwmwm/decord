// Module ID: 20673
// Function ID: 20674
// Name: NPSTriggerManager
// Dependencies: [20674, 5444, 12219, 7061, 2]

// Module 20673 (NPSTriggerManager)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5444 */;
import useKeyboardIsOpen from "useKeyboardIsOpen" /* 7061 */;
import isAlertOrActionSheetOpen from "isAlertOrActionSheetOpen" /* 12219 */;
import qualtrics_NPSTriggerManagerDefault from "qualtrics/NPSTriggerManager" /* 20674 */;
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
