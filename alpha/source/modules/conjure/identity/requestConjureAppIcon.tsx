// Module ID: 19567
// Function ID: 19568
// Name: requestConjureAppIcon
// Dependencies: [8038, 1114, 4499, 2]
// Exports: default

// Module 19567 (requestConjureAppIcon)
import intl2 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 8038 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
const result = size.fileFinishedImporting("modules/conjure/identity/requestConjureAppIcon.tsx");

export default function requestConjureAppIcon(arg0) {
  const intl = intl2.intl;
  return sendUserMessage(arg0, intl.string(_modDef4499["hOg/Uu"]));
};
