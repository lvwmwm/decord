// Module ID: 12035
// Function ID: 12036
// Name: isAlertOrActionSheetOpen
// Dependencies: [5756, 12036, 5768, 2]
// Exports: isAlertOrActionSheetOpen

// Module 12035 (isAlertOrActionSheetOpen)
import useAlertStore2 from "useAlertStore" /* 5768 */;
import ActionSheetStore from "ActionSheetStore" /* 5756 */;
import AlertStore from "AlertStore" /* 12036 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("components_native/chat/isAlertOrActionSheetOpen.tsx");

export function isAlertOrActionSheetOpen(selectedChannelId) {
  let obj = arg1;
  if (arg1 === undefined) {
    obj = ActionSheetStore;
  }
  let obj2 = arg2;
  if (arg2 === undefined) {
    obj2 = AlertStore;
  }
  let tmp = null != obj.getContent();
  const tmp2 = null != obj2.getAlert();
  const useAlertStore = useAlertStore2.useAlertStore;
  const tmp3 = useAlertStore.getState().alerts.length > 0;
  if (!tmp) {
    tmp = tmp2;
  }
  if (!tmp) {
    tmp = tmp3;
  }
  return tmp;
}
