// Module ID: 16002
// Function ID: 16003
// Name: turnOnConjureServerWidget
// Dependencies: [5741, 15998, 6023, 5740, 7969, 2126, 12546, 2]
// Exports: default

// Module 16002 (turnOnConjureServerWidget)
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import toastUtils from "toastUtils" /* 6023 */;
import ApplicationUtils from "ApplicationUtils" /* 12546 */;
import conjureServerWidgetConsent from "conjureServerWidgetConsent" /* 15998 */;
import ActionSheetStore from "ActionSheetStore" /* 5741 */;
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
