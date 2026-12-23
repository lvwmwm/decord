// Module ID: 19549
// Function ID: 19550
// Name: requestConjureAppIcon
// Dependencies: [8034, 1114, 4497, 2]
// Exports: default

// Module 19549 (requestConjureAppIcon)
import intl2 from "intl" /* 1114 */;
import _modDef4497 from "module_4497" /* 4497 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 8034 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
const result = size.fileFinishedImporting("modules/conjure/identity/requestConjureAppIcon.tsx");

export default function requestConjureAppIcon(arg0) {
  const intl = intl2.intl;
  return sendUserMessage(arg0, intl.string(_modDef4497["hOg/Uu"]));
};
