// Module ID: 19077
// Function ID: 19078
// Name: conjureSettingsSaved
// Dependencies: [7710, 7763, 1112, 4356, 14898, 2]
// Exports: settleProjectSettingsSave

// Module 19077 (conjureSettingsSaved)
import intl2 from "intl" /* 1112 */;
import _modDef4356 from "module_4356" /* 4356 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7763 */;
import conjureSettingsConnection from "conjureSettingsConnection" /* 14898 */;
import ConjureChatStore from "ConjureChatStore" /* 7710 */;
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
    sendUserMessage(arg0, intl.string(_modDef4356["08bsJL"]));
  }
}
