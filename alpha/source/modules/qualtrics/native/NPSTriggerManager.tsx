// Module ID: 20679
// Function ID: 20680
// Name: NPSTriggerManager
// Dependencies: [20680, 5444, 12262, 7061, 2]

// Module 20679 (NPSTriggerManager)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5444 */;
import useKeyboardIsOpen from "useKeyboardIsOpen" /* 7061 */;
import isAlertOrActionSheetOpen from "isAlertOrActionSheetOpen" /* 12262 */;
import qualtrics_NPSTriggerManagerDefault from "qualtrics/NPSTriggerManager" /* 20680 */;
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
