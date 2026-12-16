// Module ID: 13264
// Function ID: 13265
// Name: useCanInstallApplication
// Dependencies: [5489, 2172, 504, 12404, 2]
// Exports: default

// Module 13264 (useCanInstallApplication)
import ApplicationInstallUtils from "ApplicationInstallUtils" /* 12404 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5489 */;
import ApplicationStore from "ApplicationStore" /* 2172 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let result = size.fileFinishedImporting("modules/applications/useCanInstallApplication.tsx");

export default function useCanInstallApplication(arg0) {
  let closure_0;
  _require = arg0;
  let obj = require("get initialized");
  const items = [ApplicationStore, ConjureProjectStore];
  const items1 = [arg0];
  return obj.useStateFromStores(items, () => {
    let result = null != closure_0;
    if (result) {
      const obj = ApplicationInstallUtils;
      result = obj.canInstallApplication(tmp);
    }
    return result;
  }, items1);
};
