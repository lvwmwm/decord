// Module ID: 11595
// Function ID: 11596
// Name: ShowSafetyToast
// Dependencies: [5925, 10710, 2]
// Exports: showSafetyToast

// Module 11595 (ShowSafetyToast)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5925 */;
import ShieldIcon from "ShieldIcon" /* 10710 */;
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
