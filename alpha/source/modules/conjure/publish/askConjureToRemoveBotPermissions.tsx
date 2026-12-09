// Module ID: 19183
// Function ID: 19184
// Name: askConjureToRemoveBotPermissions
// Dependencies: [7819, 1113, 4345, 7776, 2]
// Exports: default

// Module 19183 (askConjureToRemoveBotPermissions)
import intl2 from "intl" /* 1113 */;
import _modDef4345 from "module_4345" /* 4345 */;
import conjureBotPermissions from "conjureBotPermissions" /* 7776 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7819 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
let result = size.fileFinishedImporting("modules/conjure/publish/askConjureToRemoveBotPermissions.tsx");

export default function askConjureToRemoveBotPermissions(arg0, allowableBotPermissions) {
  let result;
  const intl = intl2.intl;
  const formatToPlainString = intl.formatToPlainString;
  const obj = { permissions: result.join(", ") };
  const tPn7DK = _modDef4345.tPn7DK;
  const obj2 = conjureBotPermissions;
  result = obj2.conjureBotPermissionNames(allowableBotPermissions);
  return sendUserMessage(arg0, formatToPlainString(tPn7DK, obj));
};
