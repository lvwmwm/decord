// Module ID: 19661
// Function ID: 19662
// Name: openConjureMovedProject
// Dependencies: [19645, 11047, 2027, 5835, 11291, 2]
// Exports: default

// Module 19661 (openConjureMovedProject)
import KeyboardManagerUtils from "KeyboardManagerUtils" /* 2027 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11047 */;
import openConjureProject from "openConjureProject" /* 11291 */;
import conjureProjectLeaveRequests from "conjureProjectLeaveRequests" /* 19645 */;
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
