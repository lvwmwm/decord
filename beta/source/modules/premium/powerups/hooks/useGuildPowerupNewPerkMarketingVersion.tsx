// Module ID: 13939
// Function ID: 13940
// Name: useGuildPowerupNewPerkMarketingVersion
// Dependencies: [19, 5260, 5328, 8696, 1071, 504, 8615, 9445, 2]
// Exports: default

// Module 13939 (useGuildPowerupNewPerkMarketingVersion)
import Constants from "Constants" /* 1071 */;
import Powerups from "Powerups" /* 8615 */;
import GuildSettingsServerTagUtils from "GuildSettingsServerTagUtils" /* 9445 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5260 */;
import PermissionStore from "PermissionStore" /* 5328 */;
import GuildPowerupsConstants from "GuildPowerupsConstants" /* 8696 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap;

let hasOwnProperty;
let metroRequire;
({ GuildPowerupNewPerkMarketingVersion: hasOwnProperty, NEW_PERK_MARKETING_VERSION_TO_POWERUP_SKU_ID_SET: metroRequire } = GuildPowerupsConstants);
const Permissions = Constants.Permissions;
const result = size.fileFinishedImporting("modules/premium/powerups/hooks/useGuildPowerupNewPerkMarketingVersion.tsx");

export default function useGuildPowerupNewPerkMarketingVersion(arg0, arg1) {
  let closure_0;
  let closure_1;
  _require = arg0;
  dependencyMap = arg1;
  let obj = require("get initialized");
  const items = [PermissionStore, GuildStore];
  const stateFromStores = obj.useStateFromStores(items, () => PermissionStore.can(Permissions.MANAGE_GUILD, GuildStore.getGuild(closure_0)));
  const items1 = [arg1, arg0, stateFromStores];
  return stateFromStores.useMemo(() => {
    let GUILD_TAG_BADGE_PACKS_WAVE_TWO;
    let tmp18;
    let tmp6;
    let tmp = closure_1;
    let tmp2;
    if (closure_1 != null) {
      const allPowerups = tmp.allPowerups;
      if (allPowerups != null) {
        tmp2 = allPowerups[Powerups.GUILD_POWERUP_TAG_SKU_ID];
      }
    }
    const tmp5 = null != tmp2;
    if (tmp != null) {
      let unlockedPowerups = tmp.unlockedPowerups;
      if (unlockedPowerups != null) {
        tmp6 = unlockedPowerups[Powerups.GUILD_POWERUP_TAG_SKU_ID];
      }
    }
    if (tmp5) {
      if (null == tmp6) {
        const tmp9 = stateFromStores;
        if (tmp9) {
          const obj = GuildSettingsServerTagUtils;
          if (obj.canUseMobileServerTagSettings(closure_0)) {
            return hasOwnProperty.GUILD_TAG;
          }
        }
      }
    }
    let tmp14;
    if (tmp != null) {
      const allPowerups2 = tmp.allPowerups;
      if (allPowerups2 != null) {
        tmp14 = allPowerups2[Powerups.GUILD_POWERUP_MAX_FILE_SIZE_250_MB_SKU_ID];
      }
    }
    const tmp17 = null != tmp14;
    if (tmp != null) {
      const unlockedPowerups2 = tmp.unlockedPowerups;
      if (unlockedPowerups2 != null) {
        tmp18 = unlockedPowerups2[Powerups.GUILD_POWERUP_MAX_FILE_SIZE_250_MB_SKU_ID];
      }
    }
    if (tmp17) {
      let FILE_UPLOAD_250_MB;
      if (null == tmp18) {
        FILE_UPLOAD_250_MB = hasOwnProperty.FILE_UPLOAD_250_MB;
      }
      return FILE_UPLOAD_250_MB;
    }
    const arr = Array.from(metroRequire[hasOwnProperty.GUILD_TAG_BADGE_PACKS_WAVE_TWO]);
    const tmp22 = metroRequire;
    if (arr.some((item) => {
      let tmp;
      if (closure_1_1 != null) {
        const unlockedPowerups = closure_1_1.unlockedPowerups;
        if (unlockedPowerups != null) {
          tmp = unlockedPowerups[item];
        }
      }
      return null != tmp;
    })) {
      const _Array = Array;
      let num = 0;
      const arr2 = Array.from(tmp22[hasOwnProperty.GUILD_TAG_BADGE_PACKS_WAVE_ONE]);
      if (!arr2.some((item) => {
        let tmp;
        if (closure_1_1 != null) {
          const unlockedPowerups = closure_1_1.unlockedPowerups;
          if (unlockedPowerups != null) {
            tmp = unlockedPowerups[item];
          }
        }
        return null != tmp;
      })) {
        num = hasOwnProperty.GUILD_TAG_BADGE_PACKS_WAVE_ONE;
      }
      GUILD_TAG_BADGE_PACKS_WAVE_TWO = num;
    } else {
      GUILD_TAG_BADGE_PACKS_WAVE_TWO = hasOwnProperty.GUILD_TAG_BADGE_PACKS_WAVE_TWO;
    }
    FILE_UPLOAD_250_MB = GUILD_TAG_BADGE_PACKS_WAVE_TWO;
  }, items1);
};
