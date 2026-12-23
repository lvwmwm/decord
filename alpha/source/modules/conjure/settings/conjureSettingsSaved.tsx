// Module ID: 11168
// Function ID: 11169
// Name: conjureSettingsSaved
// Dependencies: [7975, 8034, 1114, 4497, 11164, 2]
// Exports: settleProjectSettingsSave

// Module 11168 (conjureSettingsSaved)
import intl2 from "intl" /* 1114 */;
import _modDef4497 from "module_4497" /* 4497 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 8034 */;
import conjureSettingsConnection from "conjureSettingsConnection" /* 11164 */;
import ConjureChatStore from "ConjureChatStore" /* 7975 */;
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
    sendUserMessage(arg0, intl.string(_modDef4497["08bsJL"]), undefined, { queueBehindTurn: true });
  }
}
