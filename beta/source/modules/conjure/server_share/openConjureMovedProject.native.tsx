// Module ID: 19531
// Function ID: 19532
// Name: openConjureMovedProject
// Dependencies: [19512, 11264, 2027, 5832, 11263, 2]
// Exports: default

// Module 19531 (openConjureMovedProject)
import KeyboardManagerUtils from "KeyboardManagerUtils" /* 2027 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import openConjureProject from "openConjureProject" /* 11263 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11264 */;
import conjureProjectLeaveRequests from "conjureProjectLeaveRequests" /* 19512 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/conjure/server_share/openConjureMovedProject.native.tsx");

export default function openConjureMovedProject(id, guildId) {
  const obj = conjureProjectLeaveRequests;
  const obj2 = { type: "moved", guildId };
  const conjureProjectLeave = obj.requestConjureProjectLeave(id.id, obj2);
  if (null != guildId) {
    const tmpResult = KeyboardManagerUtils;
    const result = tmpResult.dismissGlobalKeyboard();
    const obj4 = ActionSheetActionCreatorsDefault;
    obj4.hideAllActionSheets();
    const tmpResult2 = openConjureProject;
    tmpResult2.openConjureProject(guildId, id.id);
  } else {
    openConjureHomeScreenDefault(id.id);
  }
};
