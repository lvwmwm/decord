// Module ID: 19420
// Function ID: 19421
// Name: conjureSettingsSaved
// Dependencies: [7905, 7964, 1114, 4462, 15360, 2]
// Exports: settleProjectSettingsSave

// Module 19420 (conjureSettingsSaved)
import intl2 from "intl" /* 1114 */;
import _modDef4462 from "module_4462" /* 4462 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7964 */;
import conjureSettingsConnection from "conjureSettingsConnection" /* 15360 */;
import ConjureChatStore from "ConjureChatStore" /* 7905 */;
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
    sendUserMessage(arg0, intl.string(_modDef4462["08bsJL"]), undefined, { queueBehindTurn: true });
  }
}
