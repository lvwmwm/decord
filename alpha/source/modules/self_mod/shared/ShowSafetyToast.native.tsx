// Module ID: 12218
// Function ID: 12219
// Name: ShowSafetyToast
// Dependencies: [6116, 11332, 2]
// Exports: showSafetyToast

// Module 12218 (ShowSafetyToast)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6116 */;
import ShieldIcon from "ShieldIcon" /* 11332 */;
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
