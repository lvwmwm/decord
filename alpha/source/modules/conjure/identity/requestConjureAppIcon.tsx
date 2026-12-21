// Module ID: 19434
// Function ID: 19435
// Name: requestConjureAppIcon
// Dependencies: [7936, 1114, 4434, 2]
// Exports: default

// Module 19434 (requestConjureAppIcon)
import intl2 from "intl" /* 1114 */;
import _modDef4434 from "module_4434" /* 4434 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7936 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
const result = size.fileFinishedImporting("modules/conjure/identity/requestConjureAppIcon.tsx");

export default function requestConjureAppIcon(arg0) {
  const intl = intl2.intl;
  return sendUserMessage(arg0, intl.string(_modDef4434["hOg/Uu"]));
};
