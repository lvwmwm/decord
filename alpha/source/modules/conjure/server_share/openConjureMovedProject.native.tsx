// Module ID: 18577
// Function ID: 18578
// Name: openConjureMovedProject
// Dependencies: [11467, 11464, 2019, 5257, 14297, 2]
// Exports: default

// Module 18577 (openConjureMovedProject)
import KeyboardManagerUtils from "KeyboardManagerUtils" /* 2019 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5257 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 11464 */;
import conjureProjectLeaveRequests from "conjureProjectLeaveRequests" /* 11467 */;
import openConjureProject from "openConjureProject" /* 14297 */;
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
