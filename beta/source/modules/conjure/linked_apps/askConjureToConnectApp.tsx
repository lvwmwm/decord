// Module ID: 11261
// Function ID: 11262
// Name: askConjureToConnectApp
// Dependencies: [11262, 1114, 4497, 2]
// Exports: default

// Module 11261 (askConjureToConnectApp)
import intl2 from "intl" /* 1114 */;
import _modDef4497 from "module_4497" /* 4497 */;
import conjureComposerPrefill2 from "conjureComposerPrefill" /* 11262 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/linked_apps/askConjureToConnectApp.tsx");

export default function askConjureToConnectApp(projectId) {
  const requestConjureComposerPrefill = conjureComposerPrefill2.requestConjureComposerPrefill;
  conjureComposerPrefill2;
  const intl = intl2.intl;
  const conjureComposerPrefill = requestConjureComposerPrefill(projectId, intl.string(_modDef4497.Lzc5tO));
};
