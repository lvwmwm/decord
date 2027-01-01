// Module ID: 11198
// Function ID: 11199
// Name: conjureSettingsSaved
// Dependencies: [7981, 8053, 1114, 4499, 11196, 2]
// Exports: settleProjectSettingsSave

// Module 11198 (conjureSettingsSaved)
import intl2 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 8053 */;
import conjureSettingsConnection from "conjureSettingsConnection" /* 11196 */;
import ConjureChatStore from "ConjureChatStore" /* 7981 */;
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
