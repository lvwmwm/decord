// Module ID: 14299
// Function ID: 14300
// Name: getChannelMoveBlocker
// Dependencies: [5260, 6263, 5599, 14300, 9289, 2]
// Exports: default

// Module 14299 (getChannelMoveBlocker)
import FavoritesUtils from "FavoritesUtils" /* 5599 */;
import isOptInEnabled from "isOptInEnabled" /* 9289 */;
import canManageChannelList from "canManageChannelList" /* 14300 */;
import GuildStore from "GuildStore" /* 5260 */;
import UserGuildSettingsStore from "UserGuildSettingsStore" /* 6263 */;
import size from "module_2" /* 2 */;

const canManageChannelListDefault = canManageChannelList;

const result = size.fileFinishedImporting("modules/channel_sorting/getChannelMoveBlocker.tsx");

export default function getChannelMoveBlocker(getGuildId, guildId) {
  const obj = FavoritesUtils;
  if (obj.isFavoritesGuildId(guildId)) {
    return null;
  } else {
    const guild = GuildStore.getGuild(getGuildId.getGuildId());
    if (null != guild) {
      let obj4;
      const tmp8 = canManageChannelListDefault;
      const tmpResult = canManageChannelList;
      if (tmp8(tmpResult.getContainingCategory(getGuildId), guild)) {
        let tmp10;
        const tmpResult2 = isOptInEnabled;
        if (tmpResult2.isOptInEnabledForGuild(guild.id)) {
          tmp10 = { reason: "opt-in-channels", guild };
          const obj2 = { reason: "opt-in-channels", guild };
        } else {
          tmp10 = null;
          if (UserGuildSettingsStore.isFavorite(guild.id, getGuildId.id)) {
            tmp10 = { reason: "pinned-channel", guild };
            const obj3 = { reason: "pinned-channel", guild };
          }
        }
        obj4 = tmp10;
      }
      return obj4;
    }
    obj4 = { reason: "no-permission" };
  }
};
