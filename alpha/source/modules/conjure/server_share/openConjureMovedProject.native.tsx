// Module ID: 19411
// Function ID: 19412
// Name: openConjureMovedProject
// Dependencies: [19389, 11107, 2026, 5736, 11106, 2]
// Exports: default

// Module 19411 (openConjureMovedProject)
import KeyboardManagerUtils from "KeyboardManagerUtils" /* 2026 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import openConjureProject from "openConjureProject" /* 11106 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11107 */;
import conjureProjectLeaveRequests from "conjureProjectLeaveRequests" /* 19389 */;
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
