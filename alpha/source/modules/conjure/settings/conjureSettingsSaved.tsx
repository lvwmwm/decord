// Module ID: 11011
// Function ID: 11012
// Name: conjureSettingsSaved
// Dependencies: [7877, 7936, 1114, 4434, 11007, 2]
// Exports: settleProjectSettingsSave

// Module 11011 (conjureSettingsSaved)
import intl2 from "intl" /* 1114 */;
import _modDef4434 from "module_4434" /* 4434 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7936 */;
import conjureSettingsConnection from "conjureSettingsConnection" /* 11007 */;
import ConjureChatStore from "ConjureChatStore" /* 7877 */;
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
    sendUserMessage(arg0, intl.string(_modDef4434["08bsJL"]), undefined, { queueBehindTurn: true });
  }
}
