// Module ID: 13571
// Function ID: 13572
// Name: useGameServerFeaturedGameNames
// Dependencies: [8516, 9363, 1113, 3437, 2]
// Exports: default

// Module 13571 (useGameServerFeaturedGameNames)
import _modDef3437 from "module_3437" /* 3437 */;
import useGame from "useGame" /* 9363 */;
import GameServerConstants from "GameServerConstants" /* 8516 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
({ MINECRAFT_GAME_ID: c3, HYTALE_GAME_ID: closure_4 } = GameServerConstants);
const result = size.fileFinishedImporting("modules/game_server/hooks/useGameServerFeaturedGameNames.tsx");

export default function useGameServerFeaturedGameNames() {
  let name1;
  const obj = useGame;
  const data = obj.useGame(_false).data;
  const obj2 = useGame;
  const data2 = obj2.useGame(React3).data;
  let name;
  if (data != null) {
    name = data.name;
  }
  if (name == null) {
    const intl = tmp(1113).intl;
    name = intl.string(_modDef3437["1Ar+xX"]);
  }
  const obj3 = { gameName: name, gameName2: name1 };
  name1 = undefined;
  if (data2 != null) {
    name1 = data2.name;
  }
  if (name1 == null) {
    const intl2 = tmp(1113).intl;
    name1 = intl2.string(_modDef3437.GpNuPI);
  }
  return obj3;
};
