// Module ID: 12224
// Function ID: 12225
// Name: ShowSafetyToast
// Dependencies: [6116, 11335, 2]
// Exports: showSafetyToast

// Module 12224 (ShowSafetyToast)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6116 */;
import ShieldIcon from "ShieldIcon" /* 11335 */;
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
