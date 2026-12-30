// Module ID: 8736
// Function ID: 8737
// Name: GuildReportRaidSystemMessage
// Dependencies: [5250, 5262, 8637, 8644, 8729, 8646, 8730, 8648, 1114, 1421, 1419, 2]
// Exports: createGuildReportRaidSystemMessage

// Module 8736 (GuildReportRaidSystemMessage)
import intl3 from "intl" /* 1114 */;
import AvatarUtils from "AvatarUtils" /* 1419 */;
import utils_AvatarUtils from "utils/AvatarUtils" /* 1421 */;
import resolveMessageContentColorsDefault from "resolveMessageContentColors" /* 8637 */;
import useAuthorWithProcessedColor from "useAuthorWithProcessedColor" /* 8644 */;
import formatUsernameOnClickDefault from "formatUsernameOnClick" /* 8646 */;
import GuildAlertModeSystemMessage from "GuildAlertModeSystemMessage" /* 8729 */;
import getTagPropertiesDefault from "getTagProperties" /* 8730 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import GuildStore from "GuildStore" /* 5262 */;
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
  const merged = Object.assign(tmp(8648)(roleStyle));
  intl = tmp8(1114).intl;
  intl2 = tmp8(1114).intl;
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
