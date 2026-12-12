// Module ID: 12206
// Function ID: 12207
// Name: useGameOrganizationGame
// Dependencies: [11840, 504, 2]
// Exports: default

// Module 12206 (useGameOrganizationGame)
import GameOrganizationGameStore from "GameOrganizationGameStore" /* 11840 */;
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
