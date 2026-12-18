// Module ID: 19326
// Function ID: 19327
// Name: useIsConjureAccessRefused
// Dependencies: [502, 7964, 504, 2]
// Exports: default

// Module 19326 (useIsConjureAccessRefused)
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 7964 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/conjure/connection/useIsConjureAccessRefused.tsx");

export default function useIsConjureAccessRefused(arg0) {
  let closure_0;
  _require = arg0;
  const items = [ConjureConnectionStore, AuthenticationStore];
  const items1 = [arg0];
  const obj = require("get initialized");
  return obj.useStateFromStores(items, () => {
    const isAccessRefusedResult = null != closure_0 && ConjureConnectionStore.isAccessRefused(tmp, AuthenticationStore.getId());
    return isAccessRefusedResult;
  }, items1);
};
