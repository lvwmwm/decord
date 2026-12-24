// Module ID: 12674
// Function ID: 12675
// Name: useGameOrganizationGame
// Dependencies: [12271, 504, 2]
// Exports: default

// Module 12674 (useGameOrganizationGame)
import GameOrganizationGameStore from "GameOrganizationGameStore" /* 12271 */;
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
