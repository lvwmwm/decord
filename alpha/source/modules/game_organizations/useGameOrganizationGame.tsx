// Module ID: 12380
// Function ID: 12381
// Name: useGameOrganizationGame
// Dependencies: [11951, 504, 2]
// Exports: default

// Module 12380 (useGameOrganizationGame)
import GameOrganizationGameStore from "GameOrganizationGameStore" /* 11951 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/game_organizations/useGameOrganizationGame.tsx");

export default function useGameOrganizationGame(arg0) {
  let closure_0;
  _require = arg0;
  const items = [GameOrganizationGameStore];
  const items1 = [arg0];
  const obj = require("get initialized");
  return obj.useStateFromStores(items, () => GameOrganizationGameStore.getGame(closure_0), items1);
};
