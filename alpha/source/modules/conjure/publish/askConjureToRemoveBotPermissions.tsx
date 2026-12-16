// Module ID: 19447
// Function ID: 19448
// Name: askConjureToRemoveBotPermissions
// Dependencies: [7934, 1114, 4451, 7887, 2]
// Exports: default

// Module 19447 (askConjureToRemoveBotPermissions)
import intl2 from "intl" /* 1114 */;
import _modDef4451 from "module_4451" /* 4451 */;
import conjureBotPermissions from "conjureBotPermissions" /* 7887 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7934 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
let result = size.fileFinishedImporting("modules/conjure/publish/askConjureToRemoveBotPermissions.tsx");

export default function askConjureToRemoveBotPermissions(arg0, allowableBotPermissions) {
  let result;
  const intl = intl2.intl;
  const formatToPlainString = intl.formatToPlainString;
  const obj = { permissions: result.join(", ") };
  const tPn7DK = _modDef4451.tPn7DK;
  const obj2 = conjureBotPermissions;
  result = obj2.conjureBotPermissionNames(allowableBotPermissions);
  return sendUserMessage(arg0, formatToPlainString(tPn7DK, obj));
};
