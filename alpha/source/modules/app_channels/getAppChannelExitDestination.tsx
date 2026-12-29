// Module ID: 14354
// Function ID: 14355
// Name: getAppChannelExitDestination
// Dependencies: [5250, 5329, 5330, 5302, 1071, 5967, 5270, 2]
// Exports: default

// Module 14354 (getAppChannelExitDestination)
import useGuildIdForChannelRoute from "useGuildIdForChannelRoute" /* 5967 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import GuildChannelStore from "GuildChannelStore" /* 5329 */;
import PermissionStore from "PermissionStore" /* 5330 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5302 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let metroImportDefault;
let metroRequire;
let tmp;
const PseudoGuildLookup = tmp(5270);
function findExitChannelInGuild(guild_id, guildIdForGenericRedirect, pseudoGuild) {
  const lastSelectedChannelId = SelectedChannelStore.getLastSelectedChannelId(guildIdForGenericRedirect);
  let tmp3 = null;
  const obj = SelectedChannelStore;
  if (null != lastSelectedChannelId) {
    tmp3 = null;
    if (lastSelectedChannelId !== tmp2) {
      let channel = ChannelStore.getChannel(lastSelectedChannelId);
      let tmp10 = null;
      if (null != channel) {
        let containsChannelResult;
        if (null != pseudoGuild) {
          const channels = pseudoGuild.channels;
          containsChannelResult = channels.containsChannel(channel);
        } else {
          containsChannelResult = channel.guild_id === guildIdForGenericRedirect;
        }
        let tmp5 = null;
        if (containsChannelResult) {
          tmp5 = null;
          if (channel.type !== constants.GUILD_APP) {
            let isPrivateResult = channel.isPrivate() || PermissionStore.can(constants2.VIEW_CHANNEL, channel);
            tmp5 = null;
            if (isPrivateResult) {
              tmp5 = channel;
            }
          }
        }
        tmp10 = tmp5;
      }
      tmp3 = tmp10;
    }
  }
  if (null != tmp3) {
    return tmp3.id;
  } else {
    const mostRecentSelectedTextChannelId = obj.getMostRecentSelectedTextChannelId(guildIdForGenericRedirect);
    let tmp11 = null;
    if (null != mostRecentSelectedTextChannelId) {
      tmp11 = null;
      if (mostRecentSelectedTextChannelId !== tmp25) {
        const channel1 = ChannelStore.getChannel(mostRecentSelectedTextChannelId);
        let tmp18 = null;
        if (null != channel1) {
          let containsChannelResult1;
          if (null != pseudoGuild) {
            const channels2 = pseudoGuild.channels;
            containsChannelResult1 = channels2.containsChannel(channel1);
          } else {
            containsChannelResult1 = channel1.guild_id === guildIdForGenericRedirect;
          }
          let tmp13 = null;
          if (containsChannelResult1) {
            tmp13 = null;
            if (channel1.type !== constants.GUILD_APP) {
              tmp13 = null;
              const isPrivateResult1 = channel1.isPrivate() || PermissionStore.can(constants2.VIEW_CHANNEL, channel1);
              if (isPrivateResult1) {
                tmp13 = channel1;
              }
            }
          }
          tmp18 = tmp13;
        }
        tmp11 = tmp18;
      }
    }
    if (null != tmp11) {
      return tmp11.id;
    } else {
      const selectableChannels = GuildChannelStore.getSelectableChannels(guildIdForGenericRedirect);
      const found = selectableChannels.find((channel) => {
        channel = channel.channel;
        let tmp = channel.id !== guild_id.id && channel.type !== metroRequire.GUILD_APP;
        if (tmp) {
          tmp = channel.isPrivate() || PermissionStore.can(metroImportDefault.VIEW_CHANNEL, channel);
          const isPrivateResult = channel.isPrivate() || PermissionStore.can(metroImportDefault.VIEW_CHANNEL, channel);
        }
        return tmp;
      });
      if (null != found) {
        return found.channel.id;
      } else {
        const found1 = selectableChannels.find((channel) => {
          channel = channel.channel;
          let tmp = channel.id !== guild_id.id;
          if (tmp) {
            tmp = channel.isPrivate() || PermissionStore.can(metroImportDefault.VIEW_CHANNEL, channel);
            const isPrivateResult = channel.isPrivate() || PermissionStore.can(metroImportDefault.VIEW_CHANNEL, channel);
          }
          return tmp;
        });
        let id;
        if (found1 != null) {
          id = found1.channel.id;
        }
        if (id == null) {
          id = null;
        }
        return id;
      }
    }
  }
}
({ ChannelTypes: metroRequire, Permissions: metroImportDefault } = Constants);
const result = size.fileFinishedImporting("modules/app_channels/getAppChannelExitDestination.tsx");

export default function getAppChannelExitDestination(guild_id) {
  const obj = useGuildIdForChannelRoute;
  const guildIdForGenericRedirect = obj.getGuildIdForGenericRedirect(guild_id);
  if (null == guildIdForGenericRedirect) {
    return { guildId: null, channelId: null };
  } else {
    const tmpResult = PseudoGuildLookup;
    const pseudoGuild = tmpResult.getPseudoGuild(guildIdForGenericRedirect);
    const tmp6 = findExitChannelInGuild(guild_id, guildIdForGenericRedirect, pseudoGuild);
    const tmp5 = findExitChannelInGuild;
    if (null != tmp6) {
      return { guildId: guildIdForGenericRedirect, channelId: tmp6 };
    } else {
      if (null != pseudoGuild) {
        if (null != guild_id.guild_id) {
          if (guild_id.guild_id !== guildIdForGenericRedirect) {
            const tmp5Result = tmp5(guild_id, guild_id.guild_id, undefined);
            if (null != tmp5Result) {
              return { guildId: guild_id.guild_id, channelId: tmp5Result };
            }
          }
        }
      }
      return { guildId: null, channelId: null };
    }
  }
};
