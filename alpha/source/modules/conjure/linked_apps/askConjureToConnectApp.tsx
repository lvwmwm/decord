// Module ID: 19435
// Function ID: 19436
// Name: askConjureToConnectApp
// Dependencies: [19436, 1114, 4462, 2]
// Exports: default

// Module 19435 (askConjureToConnectApp)
import intl2 from "intl" /* 1114 */;
import _modDef4462 from "module_4462" /* 4462 */;
import conjureComposerPrefill2 from "conjureComposerPrefill" /* 19436 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/linked_apps/askConjureToConnectApp.tsx");

export default function askConjureToConnectApp(projectId) {
  const requestConjureComposerPrefill = conjureComposerPrefill2.requestConjureComposerPrefill;
  conjureComposerPrefill2;
  const intl = intl2.intl;
  const conjureComposerPrefill = requestConjureComposerPrefill(projectId, intl.string(_modDef4462.Lzc5tO));
};
