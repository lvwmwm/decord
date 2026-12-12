// Module ID: 15906
// Function ID: 15907
// Name: turnOnConjureServerWidget
// Dependencies: [5672, 15902, 5954, 5671, 7897, 2125, 12411, 2]
// Exports: default

// Module 15906 (turnOnConjureServerWidget)
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import toastUtils from "toastUtils" /* 5954 */;
import ApplicationUtils from "ApplicationUtils" /* 12411 */;
import conjureServerWidgetConsent from "conjureServerWidgetConsent" /* 15902 */;
import ActionSheetStore from "ActionSheetStore" /* 5672 */;
import size from "module_2" /* 2 */;

const ConjureServerWidgetConsentSheet = "ConjureServerWidgetConsentSheet";
const result = size.fileFinishedImporting("modules/conjure/server_widgets/native/turnOnConjureServerWidget.tsx");

export default function turnOnConjureServerWidget(clientId, onTurnedOn, arg2, fn) {
  let open;
  let sheetKey;
  let tmp7;
  function openConsentPrompt(clientId, onTurnedOn, arg2) {
    const obj = conjureServerWidgetConsent;
    const obj2 = { onTurnedOn, showToast: toastUtils.showToast };
    const conjureServerWidgetConsentRequest = obj.getConjureServerWidgetConsentRequest(clientId, obj2, arg2);
    if (null != conjureServerWidgetConsentRequest) {
      if (open.isOpen()) {
        const openLazy = ActionSheetActionCreatorsDefault.openLazy;
        const obj3 = { sheetKey, disableHapticOnOpen: true };
        const tmp7 = asyncRequire(dependencyMap[4], dependencyMap.paths);
        const merged = Object.assign(conjureServerWidgetConsentRequest);
        openLazy(tmp7, sheetKey, obj3, "stack");
      } else {
        const tmpResult = ApplicationUtils;
        tmpResult.openOAuth2Modal(conjureServerWidgetConsentRequest);
      }
    }
  }
  try {
    openConsentPrompt(clientId, onTurnedOn, arg2);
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
