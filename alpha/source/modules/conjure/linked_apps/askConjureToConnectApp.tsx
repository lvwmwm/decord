// Module ID: 19182
// Function ID: 19183
// Name: askConjureToConnectApp
// Dependencies: [19183, 1113, 4381, 2]
// Exports: default

// Module 19182 (askConjureToConnectApp)
import intl2 from "intl" /* 1113 */;
import _modDef4381 from "module_4381" /* 4381 */;
import conjureComposerPrefill2 from "conjureComposerPrefill" /* 19183 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/linked_apps/askConjureToConnectApp.tsx");

export default function askConjureToConnectApp(projectId) {
  const requestConjureComposerPrefill = conjureComposerPrefill2.requestConjureComposerPrefill;
  conjureComposerPrefill2;
  const intl = intl2.intl;
  const conjureComposerPrefill = requestConjureComposerPrefill(projectId, intl.string(_modDef4381.Lzc5tO));
};
