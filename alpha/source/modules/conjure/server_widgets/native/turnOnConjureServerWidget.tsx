// Module ID: 16365
// Function ID: 16366
// Name: turnOnConjureServerWidget
// Dependencies: [5835, 16362, 5834, 8073, 2128, 12890, 2]
// Exports: default

// Module 16365 (turnOnConjureServerWidget)
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import ApplicationUtils from "ApplicationUtils" /* 12890 */;
import conjureServerWidgetConsent from "conjureServerWidgetConsent" /* 16362 */;
import ActionSheetStore from "ActionSheetStore" /* 5835 */;
import size from "module_2" /* 2 */;

const ConjureServerWidgetConsentSheet = "ConjureServerWidgetConsentSheet";
const result = size.fileFinishedImporting("modules/conjure/server_widgets/native/turnOnConjureServerWidget.tsx");

export default function turnOnConjureServerWidget(clientId, arg1, arg2, fn) {
  let open;
  let sheetKey;
  let tmp7;
  function openConsentPrompt(clientId, arg1, arg2) {
    const obj = conjureServerWidgetConsent;
    const conjureServerWidgetConsentRequest = obj.getConjureServerWidgetConsentRequest(clientId, arg1, arg2);
    if (null != conjureServerWidgetConsentRequest) {
      if (open.isOpen()) {
        const openLazy = ActionSheetActionCreatorsDefault.openLazy;
        const obj2 = { sheetKey, disableHapticOnOpen: true };
        const tmp7 = asyncRequire(dependencyMap[3], dependencyMap.paths);
        const merged = Object.assign(conjureServerWidgetConsentRequest);
        openLazy(tmp7, sheetKey, obj2, "stack");
      } else {
        const tmpResult = ApplicationUtils;
        tmpResult.openOAuth2Modal(conjureServerWidgetConsentRequest);
      }
    }
  }
  try {
    openConsentPrompt(clientId, arg1, arg2);
    if (fn != null) {
      let tmp6 = fn();
    }
  } catch (tmp7) {
    if (fn != null) {
      fn();
    }
    throw tmp7;
  }
};
