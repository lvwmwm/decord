// Module ID: 19145
// Function ID: 19146
// Name: conjureSettingsSaved
// Dependencies: [7775, 7828, 1113, 4370, 14968, 2]
// Exports: settleProjectSettingsSave

// Module 19145 (conjureSettingsSaved)
import intl2 from "intl" /* 1113 */;
import _modDef4370 from "module_4370" /* 4370 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7828 */;
import conjureSettingsConnection from "conjureSettingsConnection" /* 14968 */;
import ConjureChatStore from "ConjureChatStore" /* 7775 */;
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
