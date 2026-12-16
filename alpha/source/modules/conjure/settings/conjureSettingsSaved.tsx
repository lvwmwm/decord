// Module ID: 19236
// Function ID: 19237
// Name: conjureSettingsSaved
// Dependencies: [7877, 7934, 1114, 4451, 15292, 2]
// Exports: settleProjectSettingsSave

// Module 19236 (conjureSettingsSaved)
import intl2 from "intl" /* 1114 */;
import _modDef4451 from "module_4451" /* 4451 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7934 */;
import conjureSettingsConnection from "conjureSettingsConnection" /* 15292 */;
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
    sendUserMessage(arg0, intl.string(_modDef4451["08bsJL"]));
  }
}
