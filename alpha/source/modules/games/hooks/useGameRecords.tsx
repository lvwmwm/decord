// Module ID: 14892
// Function ID: 14893
// Name: useGameRecords
// Dependencies: [2145, 9311, 504, 1257, 2]
// Exports: default

// Module 14892 (useGameRecords)
import GlobalUtils from "GlobalUtils" /* 1257 */;
import GameStore from "GameStore" /* 2145 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/games/hooks/useGameRecords.tsx");

export default function useGameRecords(memo) {
  _require = memo;
  const obj = require("useGame");
  const games = obj.useGames(memo);
  const items = [GameStore];
  const items1 = [memo];
  const obj2 = require("get initialized");
  return obj2.useStateFromStoresArray(items, () => {
    let game;
    const mapped = memo.map((item) => game.getGame(item));
    return mapped.filter(GlobalUtils.isNotNullish);
  }, items1);
};
