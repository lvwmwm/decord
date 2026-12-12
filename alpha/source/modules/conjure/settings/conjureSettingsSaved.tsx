// Module ID: 19140
// Function ID: 19141
// Name: conjureSettingsSaved
// Dependencies: [7807, 7863, 1113, 4381, 15200, 2]
// Exports: settleProjectSettingsSave

// Module 19140 (conjureSettingsSaved)
import intl2 from "intl" /* 1113 */;
import _modDef4381 from "module_4381" /* 4381 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7863 */;
import conjureSettingsConnection from "conjureSettingsConnection" /* 15200 */;
import ConjureChatStore from "ConjureChatStore" /* 7807 */;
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
    sendUserMessage(arg0, intl.string(_modDef4381["08bsJL"]));
  }
}
