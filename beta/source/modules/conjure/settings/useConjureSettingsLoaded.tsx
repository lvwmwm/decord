// Module ID: 19344
// Function ID: 19345
// Name: useConjureSettingsLoaded
// Dependencies: [7876, 504, 2]
// Exports: default

// Module 19344 (useConjureSettingsLoaded)
import ConjureSettingsStore from "ConjureSettingsStore" /* 7876 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/conjure/settings/useConjureSettingsLoaded.tsx");

export default function useConjureSettingsLoaded(arg0) {
  let closure_0;
  _require = arg0;
  const items = [ConjureSettingsStore];
  const items1 = [arg0];
  const obj = require("get initialized");
  return obj.useStateFromStores(items, () => null != ConjureSettingsStore.getSettings(closure_0), items1);
};
