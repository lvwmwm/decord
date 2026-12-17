// Module ID: 13757
// Function ID: 13758
// Name: useGameServerFeaturedGameNames
// Dependencies: [8612, 9468, 1114, 3512, 2]
// Exports: default

// Module 13757 (useGameServerFeaturedGameNames)
import _modDef3512 from "module_3512" /* 3512 */;
import useGame from "useGame" /* 9468 */;
import GameServerConstants from "GameServerConstants" /* 8612 */;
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
    const intl = tmp(1114).intl;
    name = intl.string(_modDef3512["1Ar+xX"]);
  }
  const obj3 = { gameName: name, gameName2: name1 };
  name1 = undefined;
  if (data2 != null) {
    name1 = data2.name;
  }
  if (name1 == null) {
    const intl2 = tmp(1114).intl;
    name1 = intl2.string(_modDef3512.GpNuPI);
  }
  return obj3;
};
