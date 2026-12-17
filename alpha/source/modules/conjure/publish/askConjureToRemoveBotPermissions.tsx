// Module ID: 19483
// Function ID: 19484
// Name: askConjureToRemoveBotPermissions
// Dependencies: [7950, 1114, 4454, 7902, 2]
// Exports: default

// Module 19483 (askConjureToRemoveBotPermissions)
import intl2 from "intl" /* 1114 */;
import _modDef4454 from "module_4454" /* 4454 */;
import conjureBotPermissions from "conjureBotPermissions" /* 7902 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7950 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
let result = size.fileFinishedImporting("modules/conjure/publish/askConjureToRemoveBotPermissions.tsx");

export default function askConjureToRemoveBotPermissions(arg0, allowableBotPermissions) {
  let result;
  const intl = intl2.intl;
  const formatToPlainString = intl.formatToPlainString;
  const obj = { permissions: result.join(", ") };
  const tPn7DK = _modDef4454.tPn7DK;
  const obj2 = conjureBotPermissions;
  result = obj2.conjureBotPermissionNames(allowableBotPermissions);
  return sendUserMessage(arg0, formatToPlainString(tPn7DK, obj));
};
