// Module ID: 13028
// Function ID: 13029
// Name: useCanInstallApplication
// Dependencies: [5373, 2170, 504, 12162, 2]
// Exports: default

// Module 13028 (useCanInstallApplication)
import ApplicationInstallUtils from "ApplicationInstallUtils" /* 12162 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5373 */;
import ApplicationStore from "ApplicationStore" /* 2170 */;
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
