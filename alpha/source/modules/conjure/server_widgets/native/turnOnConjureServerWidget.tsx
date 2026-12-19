// Module ID: 16221
// Function ID: 16222
// Name: turnOnConjureServerWidget
// Dependencies: [5737, 16218, 6019, 5736, 7971, 2127, 12719, 2]
// Exports: default

// Module 16221 (turnOnConjureServerWidget)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import toastUtils from "toastUtils" /* 6019 */;
import ApplicationUtils from "ApplicationUtils" /* 12719 */;
import conjureServerWidgetConsent from "conjureServerWidgetConsent" /* 16218 */;
import ActionSheetStore from "ActionSheetStore" /* 5737 */;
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
