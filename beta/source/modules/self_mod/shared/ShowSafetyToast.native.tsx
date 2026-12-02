// Module ID: 11938
// Function ID: 11939
// Name: ShowSafetyToast
// Dependencies: [5783, 10137, 2]
// Exports: showSafetyToast

// Module 11938 (ShowSafetyToast)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5783 */;
import ShieldIcon from "ShieldIcon" /* 10137 */;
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
