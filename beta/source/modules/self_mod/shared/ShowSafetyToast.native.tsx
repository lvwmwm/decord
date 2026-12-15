// Module ID: 11796
// Function ID: 11797
// Name: ShowSafetyToast
// Dependencies: [5953, 10895, 2]
// Exports: showSafetyToast

// Module 11796 (ShowSafetyToast)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5953 */;
import ShieldIcon from "ShieldIcon" /* 10895 */;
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
