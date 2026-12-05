// Module ID: 19116
// Function ID: 19117
// Name: requestConjureAppIcon
// Dependencies: [7830, 1113, 4370, 2]
// Exports: default

// Module 19116 (requestConjureAppIcon)
import intl2 from "intl" /* 1113 */;
import _modDef4370 from "module_4370" /* 4370 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7830 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
const result = size.fileFinishedImporting("modules/conjure/identity/requestConjureAppIcon.tsx");

export default function requestConjureAppIcon(arg0) {
  const intl = intl2.intl;
  return sendUserMessage(arg0, intl.string(_modDef4370["hOg/Uu"]));
};
