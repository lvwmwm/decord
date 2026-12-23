// Module ID: 5570
// Function ID: 5571
// Name: RouteUtils
// Dependencies: [1072, 5256, 5270, 2, 5571]
// Exports: isPseudoGuildId, isValidChannelId, isValidGuildId

// Module 5570 (RouteUtils)
import RouteConstants from "RouteConstants" /* 1072 */;
import ChannelConstants from "ChannelConstants" /* 5256 */;
import PseudoGuildLookup from "PseudoGuildLookup" /* 5270 */;
import RouteParam from "RouteParam" /* 5571 */;
import size from "module_2" /* 2 */;

const PSEUDO_GUILD_IDS = RouteConstants.PSEUDO_GUILD_IDS;
const isStaticChannelRoute = ChannelConstants.isStaticChannelRoute;
const re4 = /^\d+$/;
const result = size.fileFinishedImporting("modules/routing/RouteUtils.tsx");
const RouteParam_export = RouteParam.RouteParam;

export { RouteParam_export as RouteParam };
export function isPseudoGuildId(guildId) {
  let hasItem = PSEUDO_GUILD_IDS.includes(guildId);
  if (!hasItem) {
    const obj = PseudoGuildLookup;
    hasItem = obj.isPseudoGuildViewId(guildId);
  }
  return hasItem;
}
export function isValidGuildId(guildId) {
  let tmp = null != guildId;
  if (tmp) {
    let isMatch;
    const obj = PseudoGuildLookup;
    if (obj.isPseudoGuildViewId(guildId)) {
      const tmp2Result = PseudoGuildLookup;
      isMatch = null != tmp2Result.getPseudoGuild(guildId);
    } else {
      let hasItem = PSEUDO_GUILD_IDS.includes(guildId);
      if (!hasItem) {
        const tmp2Result2 = PseudoGuildLookup;
        hasItem = tmp2Result2.isPseudoGuildViewId(guildId);
      }
      isMatch = hasItem || re4.test(guildId);
    }
    tmp = isMatch;
  }
  return tmp;
}
export function isValidChannelId(channelId) {
  let tmp = null == channelId;
  if (!tmp) {
    const isMatch = re4.test(channelId) || isStaticChannelRoute(channelId);
    tmp = isMatch;
  }
  return tmp;
}
