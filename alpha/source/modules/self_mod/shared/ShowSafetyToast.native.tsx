// Module ID: 11528
// Function ID: 11529
// Name: ShowSafetyToast
// Dependencies: [5861, 10643, 2]
// Exports: showSafetyToast

// Module 11528 (ShowSafetyToast)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5861 */;
import ShieldIcon from "ShieldIcon" /* 10643 */;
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
