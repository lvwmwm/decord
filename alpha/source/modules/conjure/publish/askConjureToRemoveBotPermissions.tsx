// Module ID: 19648
// Function ID: 19649
// Name: askConjureToRemoveBotPermissions
// Dependencies: [8036, 1114, 4499, 7987, 2]
// Exports: default

// Module 19648 (askConjureToRemoveBotPermissions)
import intl2 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import conjureBotPermissions from "conjureBotPermissions" /* 7987 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 8036 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
let result = size.fileFinishedImporting("modules/conjure/publish/askConjureToRemoveBotPermissions.tsx");

export default function askConjureToRemoveBotPermissions(arg0, allowableBotPermissions) {
  let result;
  const intl = intl2.intl;
  const formatToPlainString = intl.formatToPlainString;
  const obj = { permissions: result.join(", ") };
  const tPn7DK = _modDef4499.tPn7DK;
  const obj2 = conjureBotPermissions;
  result = obj2.conjureBotPermissionNames(allowableBotPermissions);
  return sendUserMessage(arg0, formatToPlainString(tPn7DK, obj));
};
