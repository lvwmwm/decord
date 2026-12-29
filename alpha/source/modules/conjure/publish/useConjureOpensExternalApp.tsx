// Module ID: 14387
// Function ID: 14388
// Name: useConjureOpensExternalApp
// Dependencies: [8000, 504, 2]
// Exports: default

// Module 14387 (useConjureOpensExternalApp)
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 8000 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/conjure/publish/useConjureOpensExternalApp.tsx");

export default function useConjureOpensExternalApp(arg0) {
  let closure_0;
  _require = arg0;
  const items = [ConjurePublishStatusStore];
  const items1 = [arg0];
  const obj = require("get initialized");
  return obj.useStateFromStores(items, () => {
    let publishStatus = null;
    if (null != closure_0) {
      publishStatus = ConjurePublishStatusStore.getPublishStatus(tmp);
    }
    let externalApp;
    if (publishStatus != null) {
      externalApp = publishStatus.externalApp;
    }
    return null != externalApp && true !== publishStatus.externalAppDisabled;
  }, items1);
};
