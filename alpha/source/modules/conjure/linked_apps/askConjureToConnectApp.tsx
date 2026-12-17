// Module ID: 19354
// Function ID: 19355
// Name: askConjureToConnectApp
// Dependencies: [19355, 1114, 4454, 2]
// Exports: default

// Module 19354 (askConjureToConnectApp)
import intl2 from "intl" /* 1114 */;
import _modDef4454 from "module_4454" /* 4454 */;
import conjureComposerPrefill2 from "conjureComposerPrefill" /* 19355 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/linked_apps/askConjureToConnectApp.tsx");

export default function askConjureToConnectApp(projectId) {
  const requestConjureComposerPrefill = conjureComposerPrefill2.requestConjureComposerPrefill;
  conjureComposerPrefill2;
  const intl = intl2.intl;
  const conjureComposerPrefill = requestConjureComposerPrefill(projectId, intl.string(_modDef4454.Lzc5tO));
};
