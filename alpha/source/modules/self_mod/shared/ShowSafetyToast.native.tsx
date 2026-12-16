// Module ID: 11874
// Function ID: 11875
// Name: ShowSafetyToast
// Dependencies: [6022, 10974, 2]
// Exports: showSafetyToast

// Module 11874 (ShowSafetyToast)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6022 */;
import ShieldIcon from "ShieldIcon" /* 10974 */;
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
