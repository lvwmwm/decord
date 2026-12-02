// Module ID: 18776
// Function ID: 18777
// Name: useConjureSettingsLoaded
// Dependencies: [7768, 504, 2]
// Exports: default

// Module 18776 (useConjureSettingsLoaded)
import ConjureSettingsStore from "ConjureSettingsStore" /* 7768 */;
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
