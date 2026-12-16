// Module ID: 19353
// Function ID: 19354
// Name: requestConjureAppIcon
// Dependencies: [7934, 1114, 4451, 2]
// Exports: default

// Module 19353 (requestConjureAppIcon)
import intl2 from "intl" /* 1114 */;
import _modDef4451 from "module_4451" /* 4451 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7934 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
const result = size.fileFinishedImporting("modules/conjure/identity/requestConjureAppIcon.tsx");

export default function requestConjureAppIcon(arg0) {
  const intl = intl2.intl;
  return sendUserMessage(arg0, intl.string(_modDef4451["hOg/Uu"]));
};
