// Module ID: 11881
// Function ID: 11882
// Name: ShowSafetyToast
// Dependencies: [5726, 10080, 2]
// Exports: showSafetyToast

// Module 11881 (ShowSafetyToast)
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5726 */;
import ShieldIcon from "ShieldIcon" /* 10080 */;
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
