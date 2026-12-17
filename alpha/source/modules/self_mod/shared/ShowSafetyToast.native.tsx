// Module ID: 11884
// Function ID: 11885
// Name: ShowSafetyToast
// Dependencies: [6037, 10984, 2]
// Exports: showSafetyToast

// Module 11884 (ShowSafetyToast)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6037 */;
import ShieldIcon from "ShieldIcon" /* 10984 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/self_mod/shared/ShowSafetyToast.native.tsx");

export function showSafetyToast(arg0) {
  let id;
  let text;
  ({ id, text } = arg0);
  const obj = ToastActionCreatorsDefault;
  const obj2 = { text, icon: ShieldIcon.ShieldIcon, iconColor: "text-brand" };
  obj.open(id, obj2);
}
