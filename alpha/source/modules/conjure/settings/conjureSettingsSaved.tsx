// Module ID: 19339
// Function ID: 19340
// Name: conjureSettingsSaved
// Dependencies: [7892, 7950, 1114, 4454, 15331, 2]
// Exports: settleProjectSettingsSave

// Module 19339 (conjureSettingsSaved)
import intl2 from "intl" /* 1114 */;
import _modDef4454 from "module_4454" /* 4454 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7950 */;
import conjureSettingsConnection from "conjureSettingsConnection" /* 15331 */;
import ConjureChatStore from "ConjureChatStore" /* 7892 */;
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
    sendUserMessage(arg0, intl.string(_modDef4454["08bsJL"]), undefined, { queueBehindTurn: true });
  }
}
