// Module ID: 14429
// Function ID: 14430
// Name: showActivitiesInvalidPermissionsAlert
// Dependencies: [5762, 1114, 2]
// Exports: showActivitiesInvalidPermissionsAlert

// Module 14429 (showActivitiesInvalidPermissionsAlert)
import intl3 from "intl" /* 1114 */;
import AlertActionCreatorsDefault from "AlertActionCreators" /* 5762 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/voice_calls/showActivitiesInvalidPermissionsAlert.tsx");

export function showActivitiesInvalidPermissionsAlert() {
  let intl;
  let intl2;
  const obj = { title: intl.string(intl3.t.otsg2R), body: intl2.string(intl3.t["/Yx5qX"]), hideActionSheet: false };
  const show = AlertActionCreatorsDefault.show;
  AlertActionCreatorsDefault;
  intl = intl3.intl;
  intl2 = intl3.intl;
  show(obj);
}
