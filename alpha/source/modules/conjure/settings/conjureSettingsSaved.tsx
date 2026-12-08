// Module ID: 18974
// Function ID: 18975
// Name: conjureSettingsSaved
// Dependencies: [7753, 7804, 1113, 4340, 15096, 2]
// Exports: settleProjectSettingsSave

// Module 18974 (conjureSettingsSaved)
import intl2 from "intl" /* 1113 */;
import _modDef4340 from "module_4340" /* 4340 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7804 */;
import conjureSettingsConnection from "conjureSettingsConnection" /* 15096 */;
import ConjureChatStore from "ConjureChatStore" /* 7753 */;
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
