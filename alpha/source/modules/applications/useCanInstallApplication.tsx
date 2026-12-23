// Module ID: 13589
// Function ID: 13590
// Name: useCanInstallApplication
// Dependencies: [5550, 2174, 504, 11215, 2]
// Exports: default

// Module 13589 (useCanInstallApplication)
import ApplicationInstallUtils from "ApplicationInstallUtils" /* 11215 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5550 */;
import ApplicationStore from "ApplicationStore" /* 2174 */;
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
