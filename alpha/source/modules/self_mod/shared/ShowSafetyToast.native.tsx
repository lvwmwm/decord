// Module ID: 12216
// Function ID: 12217
// Name: ShowSafetyToast
// Dependencies: [6114, 11330, 2]
// Exports: showSafetyToast

// Module 12216 (ShowSafetyToast)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6114 */;
import ShieldIcon from "ShieldIcon" /* 11330 */;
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
