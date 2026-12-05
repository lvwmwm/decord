// Module ID: 13390
// Function ID: 13391
// Name: useGameServerPerk
// Dependencies: [19, 8481, 8486, 8485, 7742, 504, 13391, 1113, 3462, 13392, 2]
// Exports: default

// Module 13390 (useGameServerPerk)
import intl3 from "intl" /* 1113 */;
import _modDef3462 from "module_3462" /* 3462 */;
import GuildPowerupsConstants from "GuildPowerupsConstants" /* 8485 */;
import GameServerConstants from "GameServerConstants" /* 8486 */;
import _modDef13392 from "module_13392" /* 13392 */;
import react from "react" /* 19 */;
import GameServerStore from "GameServerStore" /* 8481 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let closure_5 = GameServerConstants.GAME_SERVER_POWERUP_SKU_ID;
const GuildPowerupType = GuildPowerupsConstants.GuildPowerupType;
const result = size.fileFinishedImporting("modules/game_server/hooks/useGameServerPerk.tsx");

export default function useGameServerPerk(guildId) {
  let gameName2;
  let skuId;
  let stateFromStores;
  _require = guildId;
  let obj = require("GameServerExperiment");
  const gameServerEnabled = obj.useGameServerEnabled(guildId, "useGameServerPerk");
  let obj2 = require("get initialized");
  const items = [gameName2];
  stateFromStores = obj2.useStateFromStores(items, () => GameServerStore.getLowestGameCostForGuild(guildId));
  const tmp3 = gameServerEnabled(stateFromStores[6])();
  const gameName = tmp3.gameName;
  gameName2 = tmp3.gameName2;
  const items1 = [gameServerEnabled, stateFromStores, gameName, gameName2];
  return gameName.useMemo(() => {
    let intl;
    let intl2;
    let obj2;
    let tmp = null;
    if (gameServerEnabled) {
      tmp = null;
      if (null != stateFromStores) {
        const obj = { skuId, title: intl.string(_modDef3462["B3OfL/"]), description: intl2.format(_modDef3462["+UqyGU"], obj2), cost: tmp2, dependencies: [], type: GuildPowerupType.PERK, animatedImageUrl: _modDef13392, staticImageUrl: _modDef13392 };
        intl = intl3.intl;
        intl2 = intl3.intl;
        tmp = obj;
        obj2 = { gameName, gameName2 };
      }
    }
    return tmp;
  }, items1);
};
