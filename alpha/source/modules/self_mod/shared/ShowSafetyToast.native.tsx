// Module ID: 12322
// Function ID: 12323
// Name: ShowSafetyToast
// Dependencies: [6117, 11354, 2]
// Exports: showSafetyToast

// Module 12322 (ShowSafetyToast)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6117 */;
import ShieldIcon from "ShieldIcon" /* 11354 */;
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
