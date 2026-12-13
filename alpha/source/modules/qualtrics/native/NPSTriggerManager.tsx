// Module ID: 20497
// Function ID: 20498
// Name: NPSTriggerManager
// Dependencies: [20498, 5415, 11944, 6994, 2]

// Module 20497 (NPSTriggerManager)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5415 */;
import useKeyboardIsOpen from "useKeyboardIsOpen" /* 6994 */;
import isAlertOrActionSheetOpen from "isAlertOrActionSheetOpen" /* 11944 */;
import qualtrics_NPSTriggerManagerDefault from "qualtrics/NPSTriggerManager" /* 20498 */;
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
