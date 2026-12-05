// Module ID: 11596
// Function ID: 11597
// Name: ShowSafetyToast
// Dependencies: [5925, 10711, 2]
// Exports: showSafetyToast

// Module 11596 (ShowSafetyToast)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5925 */;
import ShieldIcon from "ShieldIcon" /* 10711 */;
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
