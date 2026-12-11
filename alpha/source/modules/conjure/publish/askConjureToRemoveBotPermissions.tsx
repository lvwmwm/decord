// Module ID: 19230
// Function ID: 19231
// Name: askConjureToRemoveBotPermissions
// Dependencies: [7853, 1113, 4379, 7810, 2]
// Exports: default

// Module 19230 (askConjureToRemoveBotPermissions)
import intl2 from "intl" /* 1113 */;
import _modDef4379 from "module_4379" /* 4379 */;
import conjureBotPermissions from "conjureBotPermissions" /* 7810 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7853 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
let result = size.fileFinishedImporting("modules/conjure/publish/askConjureToRemoveBotPermissions.tsx");

export default function askConjureToRemoveBotPermissions(arg0, allowableBotPermissions) {
  let result;
  const intl = intl2.intl;
  const formatToPlainString = intl.formatToPlainString;
  const obj = { permissions: result.join(", ") };
  const tPn7DK = _modDef4379.tPn7DK;
  const obj2 = conjureBotPermissions;
  result = obj2.conjureBotPermissionNames(allowableBotPermissions);
  return sendUserMessage(arg0, formatToPlainString(tPn7DK, obj));
};
