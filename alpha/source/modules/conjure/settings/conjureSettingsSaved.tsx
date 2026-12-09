// Module ID: 19025
// Function ID: 19026
// Name: conjureSettingsSaved
// Dependencies: [7767, 7819, 1113, 4345, 15121, 2]
// Exports: settleProjectSettingsSave

// Module 19025 (conjureSettingsSaved)
import intl2 from "intl" /* 1113 */;
import _modDef4345 from "module_4345" /* 4345 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7819 */;
import conjureSettingsConnection from "conjureSettingsConnection" /* 15121 */;
import ConjureChatStore from "ConjureChatStore" /* 7767 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
const result = size.fileFinishedImporting("modules/conjure/settings/conjureSettingsSaved.tsx");

export function settleProjectSettingsSave(arg0, incomplete) {
  let notifyAgent;
  let rebuildRequired;
  let flag = incomplete.incomplete;
  ({ rebuildRequired, notifyAgent } = incomplete);
  if (flag === undefined) {
    flag = false;
  }
  if (!notifyAgent) {
    if (!ConjureChatStore.hasPendingSettingsRequest(arg0)) {
      if (rebuildRequired) {
        const obj = conjureSettingsConnection;
        const projectRebuild = obj.requestProjectRebuild(arg0);
      }
    }
  }
  if (!flag) {
    const intl = intl2.intl;
    sendUserMessage(arg0, intl.string(_modDef4345["08bsJL"]));
  }
}
