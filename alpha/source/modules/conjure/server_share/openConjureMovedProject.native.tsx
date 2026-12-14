// Module ID: 19224
// Function ID: 19225
// Name: openConjureMovedProject
// Dependencies: [19225, 10864, 2024, 5671, 12403, 2]
// Exports: default

// Module 19224 (openConjureMovedProject)
import KeyboardManagerUtils from "KeyboardManagerUtils" /* 2024 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10864 */;
import openConjureProject from "openConjureProject" /* 12403 */;
import conjureProjectLeaveRequests from "conjureProjectLeaveRequests" /* 19225 */;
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
