// Module ID: 20411
// Function ID: 20412
// Name: NPSTriggerManager
// Dependencies: [20412, 5413, 11915, 6988, 2]

// Module 20411 (NPSTriggerManager)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5413 */;
import useKeyboardIsOpen from "useKeyboardIsOpen" /* 6988 */;
import isAlertOrActionSheetOpen from "isAlertOrActionSheetOpen" /* 11915 */;
import qualtrics_NPSTriggerManagerDefault from "qualtrics/NPSTriggerManager" /* 20412 */;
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
