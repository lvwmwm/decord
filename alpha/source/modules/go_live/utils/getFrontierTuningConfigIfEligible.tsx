// Module ID: 5510
// Function ID: 5511
// Name: getFrontierTuningConfigIfEligible
// Dependencies: [5025, 1071, 2112, 2177, 5511, 2]
// Exports: default

// Module 5510 (getFrontierTuningConfigIfEligible)
import Constants from "Constants" /* 1071 */;
import PremiumTypeUtils from "PremiumTypeUtils" /* 2112 */;
import PremiumUtilsDefault from "PremiumUtils" /* 2177 */;
import GuildStore from "GuildStore" /* 5025 */;
import size from "module_2" /* 2 */;

const BoostedGuildTiers = Constants.BoostedGuildTiers;
const result = size.fileFinishedImporting("modules/go_live/utils/getFrontierTuningConfigIfEligible.tsx");

export default function getFrontierTuningConfigIfEligible(location, currentUser, guildId) {
  if (null != guildId) {
    const guild = GuildStore.getGuild(guildId);
    let premiumTier;
    if (guild != null) {
      premiumTier = guild.premiumTier;
    }
    if (premiumTier === BoostedGuildTiers.NONE) {
      const obj4 = PremiumTypeUtils;
      if (!obj4.isPremium(currentUser)) {
        const obj = PremiumUtilsDefault;
        const tmp3 = importDefault;
        if (!obj.canStreamQuality(PremiumUtilsDefault.StreamQuality.MID, currentUser)) {
          const obj2 = { location, guildId };
          const tmp3Result = tmp3(5511);
          const config = tmp3Result.getConfig(obj2);
          let tmp6 = null;
          if (null != config.maxBitrate) {
            tmp6 = config;
          }
          return tmp6;
        }
      }
      return null;
    }
  }
  return null;
};
