// Module ID: 13858
// Function ID: 13859
// Name: getChannelMoveBlocker
// Dependencies: [5109, 6097, 5112, 13859, 9082, 2]
// Exports: default

// Module 13858 (getChannelMoveBlocker)
import FavoritesUtils from "FavoritesUtils" /* 5112 */;
import isOptInEnabled from "isOptInEnabled" /* 9082 */;
import canManageChannelList from "canManageChannelList" /* 13859 */;
import GuildStore from "GuildStore" /* 5109 */;
import UserGuildSettingsStore from "UserGuildSettingsStore" /* 6097 */;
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
