// Module ID: 11287
// Function ID: 11288
// Name: askConjureToConnectApp
// Dependencies: [11288, 1114, 4499, 2]
// Exports: default

// Module 11287 (askConjureToConnectApp)
import intl2 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import conjureComposerPrefill2 from "conjureComposerPrefill" /* 11288 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/linked_apps/askConjureToConnectApp.tsx");

export default function askConjureToConnectApp(projectId) {
  const requestConjureComposerPrefill = conjureComposerPrefill2.requestConjureComposerPrefill;
  conjureComposerPrefill2;
  const intl = intl2.intl;
  const conjureComposerPrefill = requestConjureComposerPrefill(projectId, intl.string(_modDef4499.Lzc5tO));
};
