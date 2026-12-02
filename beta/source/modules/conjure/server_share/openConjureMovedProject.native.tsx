// Module ID: 18634
// Function ID: 18635
// Name: openConjureMovedProject
// Dependencies: [11524, 11521, 2020, 5315, 14355, 2]
// Exports: default

// Module 18634 (openConjureMovedProject)
import KeyboardManagerUtils from "KeyboardManagerUtils" /* 2020 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5315 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11521 */;
import conjureProjectLeaveRequests from "conjureProjectLeaveRequests" /* 11524 */;
import openConjureProject from "openConjureProject" /* 14355 */;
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
