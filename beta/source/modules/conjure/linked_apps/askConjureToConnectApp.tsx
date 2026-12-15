// Module ID: 19182
// Function ID: 19183
// Name: askConjureToConnectApp
// Dependencies: [7863, 1113, 4381, 2]
// Exports: default

// Module 19182 (askConjureToConnectApp)
import intl2 from "intl" /* 1113 */;
import _modDef4381 from "module_4381" /* 4381 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7863 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
({ ensureConnection: c3, sendUserMessage: closure_4 } = ConjureConnectionStore);
const result = size.fileFinishedImporting("modules/conjure/linked_apps/askConjureToConnectApp.tsx");

export default function askConjureToConnectApp(arg0) {
  _false(arg0);
  const intl = intl2.intl;
  return React3(arg0, intl.string(_modDef4381.Lzc5tO));
};
