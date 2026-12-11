// Module ID: 19039
// Function ID: 19040
// Name: requestConjureAppIcon
// Dependencies: [7853, 1113, 4379, 2]
// Exports: default

// Module 19039 (requestConjureAppIcon)
import intl2 from "intl" /* 1113 */;
import _modDef4379 from "module_4379" /* 4379 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7853 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
const result = size.fileFinishedImporting("modules/conjure/identity/requestConjureAppIcon.tsx");

export default function requestConjureAppIcon(arg0) {
  const intl = intl2.intl;
  return sendUserMessage(arg0, intl.string(_modDef4379["hOg/Uu"]));
};
