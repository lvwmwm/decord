// Module ID: 18554
// Function ID: 18555
// Name: requestConjureAppIcon
// Dependencies: [7751, 1112, 4284, 2]
// Exports: default

// Module 18554 (requestConjureAppIcon)
import intl2 from "intl" /* 1112 */;
import _modDef4284 from "module_4284" /* 4284 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7751 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
const result = size.fileFinishedImporting("modules/conjure/identity/requestConjureAppIcon.tsx");

export default function requestConjureAppIcon(arg0) {
  const intl = intl2.intl;
  return sendUserMessage(arg0, intl.string(_modDef4284["hOg/Uu"]));
};
