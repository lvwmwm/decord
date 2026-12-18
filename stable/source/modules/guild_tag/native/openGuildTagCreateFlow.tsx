// Module ID: 14674
// Function ID: 14675
// Name: openGuildTagCreateFlow
// Dependencies: [13511, 8445, 5671, 14675, 2125, 1266, 2]
// Exports: default

// Module 14674 (openGuildTagCreateFlow)
import discord_common_AnalyticsUtils from "discord_common/AnalyticsUtils" /* 1266 */;
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import Powerups from "Powerups" /* 8445 */;
import openGuildPowerupsModalDefault from "openGuildPowerupsModal" /* 13511 */;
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
    const tmp10 = asyncRequire(14675, dependencyMap.paths);
    openLazy(tmp10, "GuildTagCreateGuildListBottomSheet", obj2);
  } else {
    const obj = { guildId: guilds[0].id, autoOpenPerkId: Powerups.GUILD_POWERUP_TAG_SKU_ID, analyticsLocation };
    const tmp3 = openGuildPowerupsModalDefault;
    tmp3(obj);
  }
};
