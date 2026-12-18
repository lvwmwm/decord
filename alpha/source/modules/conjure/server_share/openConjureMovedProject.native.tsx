// Module ID: 19390
// Function ID: 19391
// Name: openConjureMovedProject
// Dependencies: [19367, 10971, 2026, 5764, 12630, 2]
// Exports: default

// Module 19390 (openConjureMovedProject)
import KeyboardManagerUtils from "KeyboardManagerUtils" /* 2026 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10971 */;
import openConjureProject from "openConjureProject" /* 12630 */;
import conjureProjectLeaveRequests from "conjureProjectLeaveRequests" /* 19367 */;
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
