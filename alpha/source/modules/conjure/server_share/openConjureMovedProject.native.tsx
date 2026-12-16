// Module ID: 19330
// Function ID: 19331
// Name: openConjureMovedProject
// Dependencies: [19310, 10941, 2025, 5740, 12534, 2]
// Exports: default

// Module 19330 (openConjureMovedProject)
import KeyboardManagerUtils from "KeyboardManagerUtils" /* 2025 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10941 */;
import openConjureProject from "openConjureProject" /* 12534 */;
import conjureProjectLeaveRequests from "conjureProjectLeaveRequests" /* 19310 */;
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
