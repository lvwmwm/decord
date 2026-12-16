// Module ID: 11872
// Function ID: 11873
// Name: ShowSafetyToast
// Dependencies: [6022, 10972, 2]
// Exports: showSafetyToast

// Module 11872 (ShowSafetyToast)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6022 */;
import ShieldIcon from "ShieldIcon" /* 10972 */;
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
