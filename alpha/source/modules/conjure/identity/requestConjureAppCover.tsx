// Module ID: 19552
// Function ID: 19553
// Name: requestConjureAppCover
// Dependencies: [8036, 1114, 4499, 2]
// Exports: default

// Module 19552 (requestConjureAppCover)
import intl2 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 8036 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
const result = size.fileFinishedImporting("modules/conjure/identity/requestConjureAppCover.tsx");

export default function requestConjureAppCover(arg0) {
  const intl = intl2.intl;
  return sendUserMessage(arg0, intl.string(_modDef4499.tMXUiV));
};
