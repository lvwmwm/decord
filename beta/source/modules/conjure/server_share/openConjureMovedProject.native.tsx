// Module ID: 18578
// Function ID: 18579
// Name: openConjureMovedProject
// Dependencies: [11467, 11464, 2020, 5258, 14298, 2]
// Exports: default

// Module 18578 (openConjureMovedProject)
import KeyboardManagerUtils from "KeyboardManagerUtils" /* 2020 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5258 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11464 */;
import conjureProjectLeaveRequests from "conjureProjectLeaveRequests" /* 11467 */;
import openConjureProject from "openConjureProject" /* 14298 */;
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
