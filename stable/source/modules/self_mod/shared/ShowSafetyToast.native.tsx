// Module ID: 11687
// Function ID: 11688
// Name: ShowSafetyToast
// Dependencies: [5901, 10799, 2]
// Exports: showSafetyToast

// Module 11687 (ShowSafetyToast)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5901 */;
import ShieldIcon from "ShieldIcon" /* 10799 */;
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
