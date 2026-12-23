// Module ID: 11170
// Function ID: 11171
// Name: conjureSettingsSaved
// Dependencies: [7977, 8036, 1114, 4499, 11166, 2]
// Exports: settleProjectSettingsSave

// Module 11170 (conjureSettingsSaved)
import intl2 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 8036 */;
import conjureSettingsConnection from "conjureSettingsConnection" /* 11166 */;
import ConjureChatStore from "ConjureChatStore" /* 7977 */;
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
    sendUserMessage(arg0, intl.string(_modDef4499["08bsJL"]), undefined, { queueBehindTurn: true });
  }
}
