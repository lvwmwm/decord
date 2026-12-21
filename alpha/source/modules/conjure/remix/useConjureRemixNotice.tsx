// Module ID: 19488
// Function ID: 19489
// Name: useConjureRemixNotice
// Dependencies: [19, 7949, 504, 10906, 1114, 4434, 2]
// Exports: default, useConjureRemixStartedAt

// Module 19488 (useConjureRemixNotice)
import _modDef4434 from "module_4434" /* 4434 */;
import conjureRemixConnection from "conjureRemixConnection" /* 10906 */;
import react from "react" /* 19 */;
import ConjureRemixStore from "ConjureRemixStore" /* 7949 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/conjure/remix/useConjureRemixNotice.tsx");

export default function useConjureRemixNotice(arg0) {
  let closure_0;
  let intl;
  let intl2;
  let obj3;
  let obj4;
  _require = arg0;
  let obj = require("get initialized");
  const items = [ConjureRemixStore];
  const stateFromStores = obj.useStateFromStores(items, () => ConjureRemixStore.getFailure(closure_0));
  [][0] = arg0;
  let tmp5 = null;
  if (null != stateFromStores) {
    const obj2 = { message: intl.format(_modDef4434.Up6Ssw, obj3), retry: obj4 };
    intl = tmp(1114).intl;
    obj3 = { reason: stateFromStores };
    obj4 = { text: intl2.string(_modDef4434["ywA+ET"]), onClick: tmp4 };
    intl2 = tmp(1114).intl;
    tmp5 = obj2;
  }
  return tmp5;
};
export function useConjureRemixStartedAt(projectId) {
  _require = projectId;
  const items = [ConjureRemixStore];
  const items1 = [projectId];
  const obj = require("get initialized");
  return obj.useStateFromStores(items, () => ConjureRemixStore.getSetupStartedAt(projectId), items1);
}
