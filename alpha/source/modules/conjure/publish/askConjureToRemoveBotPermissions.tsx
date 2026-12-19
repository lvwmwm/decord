// Module ID: 19525
// Function ID: 19526
// Name: askConjureToRemoveBotPermissions
// Dependencies: [7936, 1114, 4434, 7887, 2]
// Exports: default

// Module 19525 (askConjureToRemoveBotPermissions)
import intl2 from "intl" /* 1114 */;
import _modDef4434 from "module_4434" /* 4434 */;
import conjureBotPermissions from "conjureBotPermissions" /* 7887 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7936 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
let result = size.fileFinishedImporting("modules/conjure/publish/askConjureToRemoveBotPermissions.tsx");

export default function askConjureToRemoveBotPermissions(arg0, allowableBotPermissions) {
  let result;
  const intl = intl2.intl;
  const formatToPlainString = intl.formatToPlainString;
  const obj = { permissions: result.join(", ") };
  const tPn7DK = _modDef4434.tPn7DK;
  const obj2 = conjureBotPermissions;
  result = obj2.conjureBotPermissionNames(allowableBotPermissions);
  return sendUserMessage(arg0, formatToPlainString(tPn7DK, obj));
};
