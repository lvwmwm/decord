// Module ID: 20817
// Function ID: 20818
// Name: NPSTriggerManager
// Dependencies: [20818, 5543, 12384, 7159, 2]

// Module 20817 (NPSTriggerManager)
import NavigationRouteUtils from "NavigationRouteUtils" /* 5543 */;
import useKeyboardIsOpen from "useKeyboardIsOpen" /* 7159 */;
import isAlertOrActionSheetOpen from "isAlertOrActionSheetOpen" /* 12384 */;
import qualtrics_NPSTriggerManagerDefault from "qualtrics/NPSTriggerManager" /* 20818 */;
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
