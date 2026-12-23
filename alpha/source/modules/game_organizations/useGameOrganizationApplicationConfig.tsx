// Module ID: 12777
// Function ID: 12778
// Name: useGameOrganizationApplicationConfig
// Dependencies: [12014, 504, 2]
// Exports: default

// Module 12777 (useGameOrganizationApplicationConfig)
import GameOrganizationApplicationConfigStore from "GameOrganizationApplicationConfigStore" /* 12014 */;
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
