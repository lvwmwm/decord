// Module ID: 19147
// Function ID: 19148
// Name: conjureSettingsSaved
// Dependencies: [7777, 7830, 1113, 4370, 14970, 2]
// Exports: settleProjectSettingsSave

// Module 19147 (conjureSettingsSaved)
import intl2 from "intl" /* 1113 */;
import _modDef4370 from "module_4370" /* 4370 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7830 */;
import conjureSettingsConnection from "conjureSettingsConnection" /* 14970 */;
import ConjureChatStore from "ConjureChatStore" /* 7777 */;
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
    sendUserMessage(arg0, intl.string(_modDef4370["08bsJL"]));
  }
}
