// Module ID: 18915
// Function ID: 18916
// Name: conjureSettingsSaved
// Dependencies: [7748, 7799, 1113, 4338, 15039, 2]
// Exports: settleProjectSettingsSave

// Module 18915 (conjureSettingsSaved)
import intl2 from "intl" /* 1113 */;
import _modDef4338 from "module_4338" /* 4338 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7799 */;
import conjureSettingsConnection from "conjureSettingsConnection" /* 15039 */;
import ConjureChatStore from "ConjureChatStore" /* 7748 */;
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
    sendUserMessage(arg0, intl.string(_modDef4338["08bsJL"]));
  }
}
