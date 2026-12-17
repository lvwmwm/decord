// Module ID: 19309
// Function ID: 19310
// Name: openConjureMovedProject
// Dependencies: [19286, 10953, 2026, 5755, 12600, 2]
// Exports: default

// Module 19309 (openConjureMovedProject)
import KeyboardManagerUtils from "KeyboardManagerUtils" /* 2026 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5755 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10953 */;
import openConjureProject from "openConjureProject" /* 12600 */;
import conjureProjectLeaveRequests from "conjureProjectLeaveRequests" /* 19286 */;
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
