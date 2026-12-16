// Module ID: 13690
// Function ID: 13691
// Name: useGameServerPerk
// Dependencies: [19, 8597, 8602, 8601, 7842, 504, 13691, 1114, 3509, 13692, 2]
// Exports: default

// Module 13690 (useGameServerPerk)
import intl3 from "intl" /* 1114 */;
import _modDef3509 from "module_3509" /* 3509 */;
import GuildPowerupsConstants from "GuildPowerupsConstants" /* 8601 */;
import GameServerConstants from "GameServerConstants" /* 8602 */;
import _modDef13692 from "module_13692" /* 13692 */;
import react from "react" /* 19 */;
import GameServerStore from "GameServerStore" /* 8597 */;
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
        const obj = { skuId, title: intl.string(_modDef3509["B3OfL/"]), description: intl2.format(_modDef3509["+UqyGU"], obj2), cost: tmp2, dependencies: [], type: GuildPowerupType.PERK, animatedImageUrl: _modDef13692, staticImageUrl: _modDef13692 };
        intl = intl3.intl;
        intl2 = intl3.intl;
        tmp = obj;
        obj2 = { gameName, gameName2 };
      }
    }
    return tmp;
  }, items1);
};
