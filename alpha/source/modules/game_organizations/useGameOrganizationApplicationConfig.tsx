// Module ID: 12660
// Function ID: 12661
// Name: useGameOrganizationApplicationConfig
// Dependencies: [11898, 504, 2]
// Exports: default

// Module 12660 (useGameOrganizationApplicationConfig)
import GameOrganizationApplicationConfigStore from "GameOrganizationApplicationConfigStore" /* 11898 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/game_organizations/useGameOrganizationApplicationConfig.tsx");

export default function useGameOrganizationApplicationConfig(arg0) {
  let closure_0;
  _require = arg0;
  const items = [GameOrganizationApplicationConfigStore];
  const items1 = [arg0];
  const obj = require("get initialized");
  return obj.useStateFromStores(items, () => GameOrganizationApplicationConfigStore.getConfig(closure_0), items1);
};
