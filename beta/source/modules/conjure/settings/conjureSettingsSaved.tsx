// Module ID: 18590
// Function ID: 18591
// Name: conjureSettingsSaved
// Dependencies: [7717, 7751, 1112, 4284, 14817, 2]
// Exports: settleProjectSettingsSave

// Module 18590 (conjureSettingsSaved)
import intl2 from "intl" /* 1112 */;
import _modDef4284 from "module_4284" /* 4284 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7751 */;
import conjureSettingsConnection from "conjureSettingsConnection" /* 14817 */;
import ConjureChatStore from "ConjureChatStore" /* 7717 */;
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
    sendUserMessage(arg0, intl.string(_modDef4284["08bsJL"]));
  }
}
