// Module ID: 19154
// Function ID: 19155
// Name: openConjureSetupAskForm
// Dependencies: [19, 21, 5619, 19155, 18946, 19089, 2]
// Exports: default

// Module 19154 (openConjureSetupAskForm)
import Fragment from "Fragment" /* 21 */;
import ConjureSettingsSheetDefault from "ConjureSettingsSheet" /* 18946 */;
import conjureSettingsAsks from "conjureSettingsAsks" /* 19089 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/conjure/setup_asks/native/openConjureSetupAskForm.tsx");

export default function openConjureSetupAskForm(projectId, kind) {
  let askId;
  let fn;
  let request;
  if ("keys" !== kind.kind) {
    ({ request, askId } = kind);
    const showActionSheet2 = askId(5619).showActionSheet;
    const obj2 = { projectId, initialTab: "app", scopeKeys: null, note: null, notifyAgent: null != askId, onSaved: fn, isPreview: true };
    ({ keys: obj3.scopeKeys, note: obj3.note } = request);
    fn = undefined;
    askId(5619);
    const tmp10 = jsx;
    const tmp12 = ConjureSettingsSheetDefault;
    const tmp7 = askId;
    if (null != askId) {
      fn = () => {
        const obj = conjureSettingsAsks;
        return obj.markSettingsRequestSaved(askId);
      };
    }
    const obj4 = { content: tmp10(tmp12, obj2), key: tmp7(18946).CONJURE_SETTINGS_SHEET_KEY };
    showActionSheet2(obj4);
  } else {
    let obj = { content: null, key: askId(19155).CONJURE_SECRETS_SHEET_KEY };
    const showActionSheet = askId(5619).showActionSheet;
    askId(5619);
    showActionSheet(obj);
  }
};
