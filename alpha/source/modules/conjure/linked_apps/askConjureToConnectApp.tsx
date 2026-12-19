// Module ID: 11104
// Function ID: 11105
// Name: askConjureToConnectApp
// Dependencies: [11105, 1114, 4434, 2]
// Exports: default

// Module 11104 (askConjureToConnectApp)
import intl2 from "intl" /* 1114 */;
import _modDef4434 from "module_4434" /* 4434 */;
import conjureComposerPrefill2 from "conjureComposerPrefill" /* 11105 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/linked_apps/askConjureToConnectApp.tsx");

export default function askConjureToConnectApp(projectId) {
  const requestConjureComposerPrefill = conjureComposerPrefill2.requestConjureComposerPrefill;
  conjureComposerPrefill2;
  const intl = intl2.intl;
  const conjureComposerPrefill = requestConjureComposerPrefill(projectId, intl.string(_modDef4434.Lzc5tO));
};
