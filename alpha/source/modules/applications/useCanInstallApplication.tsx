// Module ID: 12915
// Function ID: 12916
// Name: useCanInstallApplication
// Dependencies: [5402, 2169, 504, 12062, 2]
// Exports: default

// Module 12915 (useCanInstallApplication)
import ApplicationInstallUtils from "ApplicationInstallUtils" /* 12062 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5402 */;
import ApplicationStore from "ApplicationStore" /* 2169 */;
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
