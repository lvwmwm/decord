// Module ID: 19071
// Function ID: 19072
// Name: openConjureMovedProject
// Dependencies: [10823, 10784, 2024, 5634, 12326, 2]
// Exports: default

// Module 19071 (openConjureMovedProject)
import KeyboardManagerUtils from "KeyboardManagerUtils" /* 2024 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5634 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10784 */;
import conjureProjectLeaveRequests from "conjureProjectLeaveRequests" /* 10823 */;
import openConjureProject from "openConjureProject" /* 12326 */;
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
