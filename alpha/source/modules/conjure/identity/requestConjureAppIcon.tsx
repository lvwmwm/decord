// Module ID: 18943
// Function ID: 18944
// Name: requestConjureAppIcon
// Dependencies: [7804, 1113, 4340, 2]
// Exports: default

// Module 18943 (requestConjureAppIcon)
import intl2 from "intl" /* 1113 */;
import _modDef4340 from "module_4340" /* 4340 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7804 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
const result = size.fileFinishedImporting("modules/conjure/identity/requestConjureAppIcon.tsx");

export default function requestConjureAppIcon(arg0) {
  const intl = intl2.intl;
  return sendUserMessage(arg0, intl.string(_modDef4340["hOg/Uu"]));
};
