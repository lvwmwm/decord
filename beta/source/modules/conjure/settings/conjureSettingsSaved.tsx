// Module ID: 18534
// Function ID: 18535
// Name: conjureSettingsSaved
// Dependencies: [7660, 7694, 1112, 4246, 14760, 2]
// Exports: settleProjectSettingsSave

// Module 18534 (conjureSettingsSaved)
import intl2 from "intl" /* 1112 */;
import _modDef4246 from "module_4246" /* 4246 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7694 */;
import conjureSettingsConnection from "conjureSettingsConnection" /* 14760 */;
import ConjureChatStore from "ConjureChatStore" /* 7660 */;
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
    sendUserMessage(arg0, intl.string(_modDef4246["08bsJL"]));
  }
}
