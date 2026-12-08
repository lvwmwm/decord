// Module ID: 11694
// Function ID: 11695
// Name: ShowSafetyToast
// Dependencies: [5902, 10807, 2]
// Exports: showSafetyToast

// Module 11694 (ShowSafetyToast)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5902 */;
import ShieldIcon from "ShieldIcon" /* 10807 */;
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
