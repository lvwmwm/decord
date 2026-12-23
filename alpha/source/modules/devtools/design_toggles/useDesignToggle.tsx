// Module ID: 7050
// Function ID: 7051
// Name: useDesignToggle
// Dependencies: [7051, 504, 2]
// Exports: default

// Module 7050 (useDesignToggle)
import DesignTogglesStore from "DesignTogglesStore" /* 7051 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/devtools/design_toggles/useDesignToggle.tsx");

export default function useDesignToggle(arg0) {
  let closure_0;
  _require = arg0;
  const items = [DesignTogglesStore];
  const items1 = [arg0];
  const obj = require("get initialized");
  return obj.useStateFromStores(items, () => DesignTogglesStore.get(closure_0), items1);
};
