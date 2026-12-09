// Module ID: 11939
// Function ID: 11940
// Name: ShowSafetyToast
// Dependencies: [5783, 10138, 2]
// Exports: showSafetyToast

// Module 11939 (ShowSafetyToast)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5783 */;
import ShieldIcon from "ShieldIcon" /* 10138 */;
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
