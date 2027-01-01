// Module ID: 15250
// Function ID: 15251
// Name: openGuildTagCreateFlow
// Dependencies: [14117, 8618, 5835, 15251, 2128, 1267, 2]
// Exports: default

// Module 15250 (openGuildTagCreateFlow)
import discord_common_AnalyticsUtils from "discord_common/AnalyticsUtils" /* 1267 */;
import asyncRequire from "asyncRequire" /* 2128 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5835 */;
import Powerups from "Powerups" /* 8618 */;
import openGuildPowerupsModalDefault from "openGuildPowerupsModal" /* 14117 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_tag/native/openGuildTagCreateFlow.tsx");

export default function openGuildTagCreateFlow(guilds, analyticsLocation) {
  let items;
  let obj3;
  if (1 !== guilds.length) {
    const openLazy = ActionSheetActionCreatorsDefault.openLazy;
    const obj2 = { guilds, analyticsLocation, impressionName: discord_common_AnalyticsUtils.ImpressionNames.GUILD_TAG_CREATE_GUILD_SELECT, impressionProperties: obj3 };
    ActionSheetActionCreatorsDefault;
    obj3 = { guild_count: guilds.length, location_stack: items };
    items = [analyticsLocation];
    const tmp10 = asyncRequire(15251, dependencyMap.paths);
    openLazy(tmp10, "GuildTagCreateGuildListBottomSheet", obj2);
  } else {
    const obj = { guildId: guilds[0].id, autoOpenPerkId: Powerups.GUILD_POWERUP_TAG_SKU_ID, analyticsLocation };
    const tmp3 = openGuildPowerupsModalDefault;
    tmp3(obj);
  }
};
