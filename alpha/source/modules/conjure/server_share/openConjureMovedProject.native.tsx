// Module ID: 19123
// Function ID: 19124
// Name: openConjureMovedProject
// Dependencies: [10641, 10607, 2022, 5581, 12124, 2]
// Exports: default

// Module 19123 (openConjureMovedProject)
import KeyboardManagerUtils from "KeyboardManagerUtils" /* 2022 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5581 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10607 */;
import conjureProjectLeaveRequests from "conjureProjectLeaveRequests" /* 10641 */;
import openConjureProject from "openConjureProject" /* 12124 */;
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
