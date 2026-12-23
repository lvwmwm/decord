// Module ID: 11263
// Function ID: 11264
// Name: askConjureToConnectApp
// Dependencies: [11264, 1114, 4499, 2]
// Exports: default

// Module 11263 (askConjureToConnectApp)
import intl2 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import conjureComposerPrefill2 from "conjureComposerPrefill" /* 11264 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/linked_apps/askConjureToConnectApp.tsx");

export default function askConjureToConnectApp(projectId) {
  const requestConjureComposerPrefill = conjureComposerPrefill2.requestConjureComposerPrefill;
  conjureComposerPrefill2;
  const intl = intl2.intl;
  const conjureComposerPrefill = requestConjureComposerPrefill(projectId, intl.string(_modDef4499.Lzc5tO));
};
