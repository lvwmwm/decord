// Module ID: 11764
// Function ID: 11765
// Name: ShowSafetyToast
// Dependencies: [5950, 10862, 2]
// Exports: showSafetyToast

// Module 11764 (ShowSafetyToast)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5950 */;
import ShieldIcon from "ShieldIcon" /* 10862 */;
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
