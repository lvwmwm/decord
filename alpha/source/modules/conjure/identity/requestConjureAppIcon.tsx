// Module ID: 18930
// Function ID: 18931
// Name: requestConjureAppIcon
// Dependencies: [7800, 1113, 4338, 2]
// Exports: default

// Module 18930 (requestConjureAppIcon)
import intl2 from "intl" /* 1113 */;
import _modDef4338 from "module_4338" /* 4338 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7800 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
const result = size.fileFinishedImporting("modules/conjure/identity/requestConjureAppIcon.tsx");

export default function requestConjureAppIcon(arg0) {
  const intl = intl2.intl;
  return sendUserMessage(arg0, intl.string(_modDef4338["hOg/Uu"]));
};
