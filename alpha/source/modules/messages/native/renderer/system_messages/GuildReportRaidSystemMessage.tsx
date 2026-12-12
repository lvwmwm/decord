// Module ID: 8563
// Function ID: 8564
// Name: GuildReportRaidSystemMessage
// Dependencies: [5093, 5115, 8464, 8471, 8556, 8473, 8557, 8475, 1113, 1418, 1416, 2]
// Exports: createGuildReportRaidSystemMessage

// Module 8563 (GuildReportRaidSystemMessage)
import intl3 from "intl" /* 1113 */;
import AvatarUtils from "AvatarUtils" /* 1416 */;
import utils_AvatarUtils from "utils/AvatarUtils" /* 1418 */;
import resolveMessageContentColorsDefault from "resolveMessageContentColors" /* 8464 */;
import useAuthorWithProcessedColor from "useAuthorWithProcessedColor" /* 8471 */;
import formatUsernameOnClickDefault from "formatUsernameOnClick" /* 8473 */;
import GuildAlertModeSystemMessage from "GuildAlertModeSystemMessage" /* 8556 */;
import getTagPropertiesDefault from "getTagProperties" /* 8557 */;
import ChannelStore from "ChannelStore" /* 5093 */;
import GuildStore from "GuildStore" /* 5115 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/messages/native/renderer/system_messages/GuildReportRaidSystemMessage.tsx");

export function createGuildReportRaidSystemMessage(roleStyle) {
  let ensureAvatarSource;
  let intl;
  let intl2;
  let makeSource;
  let message;
  let str;
  let theme;
  let tmp8Result4;
  ({ message, theme } = roleStyle);
  roleStyle = roleStyle.roleStyle;
  const tmp3 = resolveMessageContentColorsDefault(theme);
  const channel = ChannelStore.getChannel(message.channel_id);
  let guild_id;
  const getGuild = GuildStore.getGuild;
  if (channel != null) {
    guild_id = channel.guild_id;
  }
  const guild = getGuild(guild_id);
  const obj = useAuthorWithProcessedColor;
  const messageAuthorWithProcessedColor = obj.getMessageAuthorWithProcessedColor(message);
  const obj2 = GuildAlertModeSystemMessage;
  let automodUsernameColor = obj2.resolveAlertModeColors(theme).automodUsernameColor;
  const obj3 = { username: messageAuthorWithProcessedColor.nick, usernameOnClick: formatUsernameOnClickDefault({ message, author: messageAuthorWithProcessedColor, roleStyle }), guildName: str };
  str = undefined;
  if (guild != null) {
    str = guild.name;
  }
  if (str == null) {
    str = "";
  }
  const obj4 = { content: intl.formatToParts(intl3.t["MTmH+u"], obj3), username: intl2.string(intl3.t.hG1StD), usernameColor: automodUsernameColor, avatarURL: ensureAvatarSource(makeSource(tmp8Result4.getAutomodAvatarURL())).uri };
  const tmp11 = getTagPropertiesDefault({ message, channel, isSystemDM: true, colors: tmp3 });
  const merged = Object.assign(tmp(8475)(roleStyle));
  intl = tmp8(1113).intl;
  intl2 = tmp8(1113).intl;
  if (automodUsernameColor == null) {
    automodUsernameColor = null;
  }
  ensureAvatarSource = utils_AvatarUtils.ensureAvatarSource;
  utils_AvatarUtils;
  makeSource = AvatarUtils.makeSource;
  AvatarUtils;
  tmp8Result4 = utils_AvatarUtils;
  const merged1 = Object.assign(tmp11);
  return obj4;
}
