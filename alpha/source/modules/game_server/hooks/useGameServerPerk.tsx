// Module ID: 13756
// Function ID: 13757
// Name: useGameServerPerk
// Dependencies: [19, 8607, 8612, 8611, 7857, 504, 13757, 1114, 3512, 13758, 2]
// Exports: default

// Module 13756 (useGameServerPerk)
import intl3 from "intl" /* 1114 */;
import _modDef3512 from "module_3512" /* 3512 */;
import GuildPowerupsConstants from "GuildPowerupsConstants" /* 8611 */;
import GameServerConstants from "GameServerConstants" /* 8612 */;
import _modDef13758 from "module_13758" /* 13758 */;
import react from "react" /* 19 */;
import GameServerStore from "GameServerStore" /* 8607 */;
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
        const obj = { skuId, title: intl.string(_modDef3512["B3OfL/"]), description: intl2.format(_modDef3512["+UqyGU"], obj2), cost: tmp2, dependencies: [], type: GuildPowerupType.PERK, animatedImageUrl: _modDef13758, staticImageUrl: _modDef13758 };
        intl = intl3.intl;
        intl2 = intl3.intl;
        tmp = obj;
        obj2 = { gameName, gameName2 };
      }
    }
    return tmp;
  }, items1);
};
