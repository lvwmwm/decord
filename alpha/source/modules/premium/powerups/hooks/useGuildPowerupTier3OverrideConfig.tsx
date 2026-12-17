// Module ID: 13736
// Function ID: 13737
// Name: useGuildPowerupTier3OverrideConfig
// Dependencies: [5179, 1071, 504, 1114, 2924, 2]
// Exports: default

// Module 13736 (useGuildPowerupTier3OverrideConfig)
import Constants from "Constants" /* 1071 */;
import _modDef2924 from "module_2924" /* 2924 */;
import GuildStore from "GuildStore" /* 5179 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const GuildFeatures = Constants.GuildFeatures;
const result = size.fileFinishedImporting("modules/premium/powerups/hooks/useGuildPowerupTier3OverrideConfig.tsx");

export default function useGuildPowerupTier3OverrideConfig(arg0) {
  let closure_0;
  let intl;
  let obj3;
  _require = arg0;
  const items = [GuildStore];
  const obj = require("get initialized");
  const tmp = _require;
  if (obj.useStateFromStores(items, () => {
    const guild = GuildStore.getGuild(closure_0);
    let hasItem;
    if (guild != null) {
      const features = guild.features;
      hasItem = features.has(GuildFeatures.PREMIUM_TIER_3_OVERRIDE);
    }
    return true === hasItem;
  })) {
    const obj2 = { shouldShow: true, text: intl.string(_modDef2924.l9n4QZ) };
    intl = tmp(1114).intl;
    obj3 = obj2;
  } else {
    obj3 = { shouldShow: false, text: "" };
  }
  return obj3;
};
