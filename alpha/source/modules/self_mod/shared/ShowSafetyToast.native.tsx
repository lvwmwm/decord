// Module ID: 11789
// Function ID: 11790
// Name: ShowSafetyToast
// Dependencies: [5953, 10886, 2]
// Exports: showSafetyToast

// Module 11789 (ShowSafetyToast)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5953 */;
import ShieldIcon from "ShieldIcon" /* 10886 */;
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
