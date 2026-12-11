// Module ID: 19259
// Function ID: 19260
// Name: askConjureToRemoveBotPermissions
// Dependencies: [7858, 1113, 4381, 7815, 2]
// Exports: default

// Module 19259 (askConjureToRemoveBotPermissions)
import intl2 from "intl" /* 1113 */;
import _modDef4381 from "module_4381" /* 4381 */;
import conjureBotPermissions from "conjureBotPermissions" /* 7815 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7858 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
let result = size.fileFinishedImporting("modules/conjure/publish/askConjureToRemoveBotPermissions.tsx");

export default function askConjureToRemoveBotPermissions(arg0, allowableBotPermissions) {
  let result;
  const intl = intl2.intl;
  const formatToPlainString = intl.formatToPlainString;
  const obj = { permissions: result.join(", ") };
  const tPn7DK = _modDef4381.tPn7DK;
  const obj2 = conjureBotPermissions;
  result = obj2.conjureBotPermissionNames(allowableBotPermissions);
  return sendUserMessage(arg0, formatToPlainString(tPn7DK, obj));
};
