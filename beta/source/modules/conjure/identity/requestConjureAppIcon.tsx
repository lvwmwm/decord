// Module ID: 18497
// Function ID: 18498
// Name: requestConjureAppIcon
// Dependencies: [7694, 1112, 4246, 2]
// Exports: default

// Module 18497 (requestConjureAppIcon)
import intl2 from "intl" /* 1112 */;
import _modDef4246 from "module_4246" /* 4246 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7694 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
const result = size.fileFinishedImporting("modules/conjure/identity/requestConjureAppIcon.tsx");

export default function requestConjureAppIcon(arg0) {
  const intl = intl2.intl;
  return sendUserMessage(arg0, intl.string(_modDef4246["hOg/Uu"]));
};
