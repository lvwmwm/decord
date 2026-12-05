// Module ID: 11648
// Function ID: 11649
// Name: ShowSafetyToast
// Dependencies: [5898, 10761, 2]
// Exports: showSafetyToast

// Module 11648 (ShowSafetyToast)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5898 */;
import ShieldIcon from "ShieldIcon" /* 10761 */;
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
