// Module ID: 19045
// Function ID: 19046
// Name: requestConjureAppIcon
// Dependencies: [7763, 1112, 4356, 2]
// Exports: default

// Module 19045 (requestConjureAppIcon)
import intl2 from "intl" /* 1112 */;
import _modDef4356 from "module_4356" /* 4356 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7763 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
const result = size.fileFinishedImporting("modules/conjure/identity/requestConjureAppIcon.tsx");

export default function requestConjureAppIcon(arg0) {
  const intl = intl2.intl;
  return sendUserMessage(arg0, intl.string(_modDef4356["hOg/Uu"]));
};
