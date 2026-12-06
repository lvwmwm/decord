// Module ID: 18962
// Function ID: 18963
// Name: openConjureMovedProject
// Dependencies: [10759, 10725, 2023, 5616, 12244, 2]
// Exports: default

// Module 18962 (openConjureMovedProject)
import KeyboardManagerUtils from "KeyboardManagerUtils" /* 2023 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5616 */;
import openConjureHomeScreenDefault from "openConjureHomeScreen" /* 10725 */;
import conjureProjectLeaveRequests from "conjureProjectLeaveRequests" /* 10759 */;
import openConjureProject from "openConjureProject" /* 12244 */;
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
