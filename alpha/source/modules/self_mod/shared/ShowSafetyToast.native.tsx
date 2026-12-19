// Module ID: 12059
// Function ID: 12060
// Name: ShowSafetyToast
// Dependencies: [6018, 11173, 2]
// Exports: showSafetyToast

// Module 12059 (ShowSafetyToast)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6018 */;
import ShieldIcon from "ShieldIcon" /* 11173 */;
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
