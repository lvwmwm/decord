// Module ID: 11738
// Function ID: 11739
// Name: isAlertOrActionSheetOpen
// Dependencies: [5646, 11739, 5658, 2]
// Exports: isAlertOrActionSheetOpen

// Module 11738 (isAlertOrActionSheetOpen)
import useAlertStore2 from "useAlertStore" /* 5658 */;
import ActionSheetStore from "ActionSheetStore" /* 5646 */;
import AlertStore from "AlertStore" /* 11739 */;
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
