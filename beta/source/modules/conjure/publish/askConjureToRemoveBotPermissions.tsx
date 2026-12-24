// Module ID: 19646
// Function ID: 19647
// Name: askConjureToRemoveBotPermissions
// Dependencies: [8034, 1114, 4497, 7985, 2]
// Exports: default

// Module 19646 (askConjureToRemoveBotPermissions)
import intl2 from "intl" /* 1114 */;
import _modDef4497 from "module_4497" /* 4497 */;
import conjureBotPermissions from "conjureBotPermissions" /* 7985 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 8034 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
let result = size.fileFinishedImporting("modules/conjure/publish/askConjureToRemoveBotPermissions.tsx");

export default function askConjureToRemoveBotPermissions(arg0, allowableBotPermissions) {
  let result;
  const intl = intl2.intl;
  const formatToPlainString = intl.formatToPlainString;
  const obj = { permissions: result.join(", ") };
  const tPn7DK = _modDef4497.tPn7DK;
  const obj2 = conjureBotPermissions;
  result = obj2.conjureBotPermissionNames(allowableBotPermissions);
  return sendUserMessage(arg0, formatToPlainString(tPn7DK, obj));
};
