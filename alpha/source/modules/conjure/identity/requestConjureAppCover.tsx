// Module ID: 19585
// Function ID: 19586
// Name: requestConjureAppCover
// Dependencies: [8040, 1114, 4499, 2]
// Exports: default

// Module 19585 (requestConjureAppCover)
import intl2 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 8040 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
const result = size.fileFinishedImporting("modules/conjure/identity/requestConjureAppCover.tsx");

export default function requestConjureAppCover(arg0) {
  const intl = intl2.intl;
  return sendUserMessage(arg0, intl.string(_modDef4499.tMXUiV));
};
