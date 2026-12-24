// Module ID: 19546
// Function ID: 19547
// Name: openConjureMovedProject
// Dependencies: [19527, 11269, 2027, 5834, 11268, 2]
// Exports: default

// Module 19546 (openConjureMovedProject)
import KeyboardManagerUtils from "KeyboardManagerUtils" /* 2027 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import openConjureProject from "openConjureProject" /* 11268 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11269 */;
import conjureProjectLeaveRequests from "conjureProjectLeaveRequests" /* 19527 */;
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
