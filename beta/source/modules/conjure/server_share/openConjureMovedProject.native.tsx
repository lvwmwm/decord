// Module ID: 19010
// Function ID: 19011
// Name: openConjureMovedProject
// Dependencies: [10797, 10763, 2023, 5619, 12282, 2]
// Exports: default

// Module 19010 (openConjureMovedProject)
import KeyboardManagerUtils from "KeyboardManagerUtils" /* 2023 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5619 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10763 */;
import conjureProjectLeaveRequests from "conjureProjectLeaveRequests" /* 10797 */;
import openConjureProject from "openConjureProject" /* 12282 */;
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
