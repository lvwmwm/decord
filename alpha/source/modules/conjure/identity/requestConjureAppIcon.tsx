// Module ID: 18993
// Function ID: 18994
// Name: requestConjureAppIcon
// Dependencies: [7819, 1113, 4345, 2]
// Exports: default

// Module 18993 (requestConjureAppIcon)
import intl2 from "intl" /* 1113 */;
import _modDef4345 from "module_4345" /* 4345 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7819 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
const result = size.fileFinishedImporting("modules/conjure/identity/requestConjureAppIcon.tsx");

export default function requestConjureAppIcon(arg0) {
  const intl = intl2.intl;
  return sendUserMessage(arg0, intl.string(_modDef4345["hOg/Uu"]));
};
