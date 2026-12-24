// Module ID: 15585
// Function ID: 15586
// Name: useMarketablePowerupPerks
// Dependencies: [19, 8699, 8700, 8619, 504, 2]
// Exports: default

// Module 15585 (useMarketablePowerupPerks)
import Powerups from "Powerups" /* 8619 */;
import react from "react" /* 19 */;
import GuildPowerupsStore from "GuildPowerupsStore" /* 8699 */;
import GuildPowerupsConstants from "GuildPowerupsConstants" /* 8700 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const GuildPowerupType = GuildPowerupsConstants.GuildPowerupType;
const GUILD_TAG_BADGE_PACKS_WAVE_TWO_SKU_ID_SET = GuildPowerupsConstants.GUILD_TAG_BADGE_PACKS_WAVE_TWO_SKU_ID_SET;
let items = [...Array.from(_module.GUILD_TAG_BADGE_PACKS_WAVE_ONE_SKU_ID_SET), ...Array.from(GUILD_TAG_BADGE_PACKS_WAVE_TWO_SKU_ID_SET), Powerups.VANITY_URL_POWERUP_SKU_ID, Powerups.GUILD_POWERUP_GUILD_THEME_SKU_ID];
const set = new Set(items);
const result = size.fileFinishedImporting("modules/premium/powerups/hooks/useMarketablePowerupPerks.tsx");

export default function useMarketablePowerupPerks(arg0) {
  let closure_0;
  let stateFromStores;
  _require = arg0;
  let items = [GuildPowerupsStore];
  const obj = require("get initialized");
  stateFromStores = obj.useStateFromStores(items, () => {
    const stateForGuild = GuildPowerupsStore.getStateForGuild(closure_0);
    let tmp2;
    if (stateForGuild != null) {
      const powerupCatalog = stateForGuild.powerupCatalog;
      if (powerupCatalog != null) {
        tmp2 = powerupCatalog[GuildPowerupType.PERK];
      }
    }
    return tmp2;
  });
  const items1 = [stateFromStores];
  return react.useMemo(() => {
    let items = stateFromStores;
    if (stateFromStores == null) {
      items = [];
    }
    return items.filter((skuId) => !set.has(skuId.skuId));
  }, items1);
};
