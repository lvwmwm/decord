// Module ID: 19071
// Function ID: 19072
// Name: conjureSettingsSaved
// Dependencies: [7801, 7853, 1113, 4379, 15165, 2]
// Exports: settleProjectSettingsSave

// Module 19071 (conjureSettingsSaved)
import intl2 from "intl" /* 1113 */;
import _modDef4379 from "module_4379" /* 4379 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7853 */;
import conjureSettingsConnection from "conjureSettingsConnection" /* 15165 */;
import ConjureChatStore from "ConjureChatStore" /* 7801 */;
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
    sendUserMessage(arg0, intl.string(_modDef4379["08bsJL"]));
  }
}
