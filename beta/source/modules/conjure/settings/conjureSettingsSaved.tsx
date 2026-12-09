// Module ID: 18964
// Function ID: 18965
// Name: conjureSettingsSaved
// Dependencies: [7751, 7802, 1113, 4340, 15085, 2]
// Exports: settleProjectSettingsSave

// Module 18964 (conjureSettingsSaved)
import intl2 from "intl" /* 1113 */;
import _modDef4340 from "module_4340" /* 4340 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7802 */;
import conjureSettingsConnection from "conjureSettingsConnection" /* 15085 */;
import ConjureChatStore from "ConjureChatStore" /* 7751 */;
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
    sendUserMessage(arg0, intl.string(_modDef4340["08bsJL"]));
  }
}
