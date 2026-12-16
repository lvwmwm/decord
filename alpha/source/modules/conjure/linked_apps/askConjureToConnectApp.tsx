// Module ID: 19266
// Function ID: 19267
// Name: askConjureToConnectApp
// Dependencies: [19267, 1114, 4451, 2]
// Exports: default

// Module 19266 (askConjureToConnectApp)
import intl2 from "intl" /* 1114 */;
import _modDef4451 from "module_4451" /* 4451 */;
import conjureComposerPrefill2 from "conjureComposerPrefill" /* 19267 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/linked_apps/askConjureToConnectApp.tsx");

export default function askConjureToConnectApp(projectId) {
  const requestConjureComposerPrefill = conjureComposerPrefill2.requestConjureComposerPrefill;
  conjureComposerPrefill2;
  const intl = intl2.intl;
  const conjureComposerPrefill = requestConjureComposerPrefill(projectId, intl.string(_modDef4451.Lzc5tO));
};
