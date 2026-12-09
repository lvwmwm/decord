// Module ID: 11685
// Function ID: 11686
// Name: ShowSafetyToast
// Dependencies: [5899, 10797, 2]
// Exports: showSafetyToast

// Module 11685 (ShowSafetyToast)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5899 */;
import ShieldIcon from "ShieldIcon" /* 10797 */;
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
