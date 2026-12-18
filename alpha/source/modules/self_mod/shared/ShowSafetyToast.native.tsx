// Module ID: 11905
// Function ID: 11906
// Name: ShowSafetyToast
// Dependencies: [6046, 11005, 2]
// Exports: showSafetyToast

// Module 11905 (ShowSafetyToast)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6046 */;
import ShieldIcon from "ShieldIcon" /* 11005 */;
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
