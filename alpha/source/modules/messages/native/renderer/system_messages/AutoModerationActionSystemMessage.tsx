// Module ID: 8496
// Function ID: 8497
// Name: AutoModerationActionSystemMessage
// Dependencies: [17, 5067, 5130, 5150, 5160, 1389, 1071, 12, 5225, 575, 8378, 8382, 6518, 1113, 8459, 2173, 8497, 8498, 1416, 8501, 6945, 1419, 8502, 8503, 8435, 5832, 5137, 5040, 8504, 8505, 2]
// Exports: createAutoModerationActionSystemMessage

// Module 8496 (AutoModerationActionSystemMessage)
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import _modDef2173 from "module_2173" /* 2173 */;
import shared from "shared" /* 5225 */;
import AssetRegistryDefault from "AssetRegistry" /* 6945 */;
import react_native from "react-native" /* 8378 */;
import AutomodMessageUtils from "AutomodMessageUtils" /* 8382 */;
import createCommonMessageDefault from "createCommonMessage" /* 8435 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 8502 */;
import react_native2 from "react-native" /* 17 */;
import ChannelStore from "ChannelStore" /* 5067 */;
import GuildMemberStore from "GuildMemberStore" /* 5130 */;
import PermissionStore from "PermissionStore" /* 5150 */;
import RelationshipStore from "RelationshipStore" /* 5160 */;
import UserStore from "UserStore" /* 1389 */;
import module_12 from "module_12" /* 12 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
let tmp;
const intl21 = tmp(1113);
const AvatarUtils = tmp(1416);
const utils_AvatarUtils = tmp(1419);
const DateUtils = tmp(5040);
const CommunicationDisabledUtils = tmp(5137);
const useChannelName = tmp(5832);
const useMessageAuthor = tmp(6518);
const AutomodNotificationEmbedTypeKeys = tmp(8459);
const AutomodRaidAlertTypes = tmp(8497);
const GuildAntiRaidUtils = tmp(8498);
const getRoleIcon = tmp(8503);
({ processColor: c3, Image: closure_4 } = react_native2);
const Permissions = Constants.Permissions;
let closure_11 = module_12.memoize((arg0) => {
  let tmp4;
  let tmpResult;
  const obj = shared;
  const isThemeDarkResult = obj.isThemeDark(arg0);
  const unsafe_rawColors = nativeDefault.unsafe_rawColors;
  const obj2 = { defaultUsernameColor: tmpResult.processColorOrThrow(tmp4) };
  tmp4 = isThemeDarkResult ? unsafe_rawColors.WHITE : unsafe_rawColors.PRIMARY_630;
  tmpResult = react_native;
  return obj2;
});
let result = size.fileFinishedImporting("modules/messages/native/renderer/system_messages/AutoModerationActionSystemMessage.tsx");

export function createAutoModerationActionSystemMessage(message) {
  let channelName;
  let colorString;
  let content;
  let embedChannel;
  let embedChannelId;
  let ensureAvatarSource2;
  let flaggedMessageId;
  let formatToPlainString2Result;
  let guildMemberAvatar;
  let iconRoleId;
  let id;
  let interactionUserId;
  let internal;
  let internal10;
  let internal2;
  let internal3;
  let internal4;
  let internal5;
  let internal6;
  let internal7;
  let internal8;
  let internal9;
  let intl11;
  let intl13;
  let intl14;
  let intl16;
  let intl19;
  let intl2;
  let intl20;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let keyword;
  let makeSource;
  let obj10;
  let obj14;
  let obj16;
  let obj18;
  let obj19;
  let processColorOrThrow;
  let processColorOrThrow10;
  let processColorOrThrow2;
  let processColorOrThrow3;
  let processColorOrThrow4;
  let processColorOrThrow5;
  let processColorOrThrow6;
  let processColorOrThrow7;
  let processColorOrThrow8;
  let processColorOrThrow9;
  let quarantineType;
  let resolveAssetSource;
  let resolveAssetSource2;
  let resolveAssetSource3;
  let resolveAssetSource4;
  let resolveAssetSource5;
  let resolveAssetSource6;
  let roleStyle;
  let ruleName;
  let str3;
  let string2Result;
  let stringResult1;
  let theme;
  let tmp37;
  let tmp69Result2;
  let tmp70;
  let tmp75;
  let tmp78;
  let tmpResult40;
  let tmpResult46;
  let tmpResult49;
  let tmpResult52;
  let tmpResult55;
  let tmpResult63;
  let tmpResult65;
  let tmpResult66;
  let tmpResult67;
  let tmpResult68;
  let uri;
  ({ message, theme, roleStyle } = message);
  const defaultUsernameColor = closure_11(theme).defaultUsernameColor;
  const obj = AutomodMessageUtils;
  if (obj.isAutomodMessageRecord(message)) {
    const tmpResult = AutomodMessageUtils;
    const result = tmpResult.extractAutomodMessageFields(message);
    ({ keyword, embedChannel, flaggedMessageId, quarantineType } = result);
    ({ ruleName, content, embedChannelId, interactionUserId } = result);
    const channel = ChannelStore.getChannel(message.getChannelId());
    let guildId;
    if (channel != null) {
      guildId = channel.getGuildId();
    }
    const tmpResult35 = useMessageAuthor;
    const messageAuthor = tmpResult35.getMessageAuthor(message);
    ({ guildMemberAvatar, colorString, iconRoleId } = messageAuthor);
    const author = message.author;
    const nick = messageAuthor.nick;
    const canResult = PermissionStore.can(Permissions.VIEW_CHANNEL, embedChannel);
    const tmpResult36 = AutomodMessageUtils;
    let str = tmpResult36.getActionHeaderTextMobile(message, author, interactionUserId);
    const intl = intl21.intl;
    const stringResult = intl.string(intl21.t["94JbM3"]);
    const tmpResult37 = AutomodMessageUtils;
    const result1 = tmpResult37.isAutomodNotification(message);
    let tmp14 = null;
    let raidAlertResolveCTAText = stringResult;
    if (result1) {
      let formatToPlainStringResult;
      const tmpResult38 = AutomodMessageUtils;
      const result2 = tmpResult38.extractAutomodNotificationFields(message);
      const notificationType = result2.notificationType;
      if (AutomodMessageUtils.IS_BACKWARDS_COMPAT_RAID_TYPE !== notificationType) {
        if (AutomodNotificationEmbedTypeKeys.AutomodNotificationEmbedTypeKeys.RAID !== notificationType) {
          if (AutomodNotificationEmbedTypeKeys.AutomodNotificationEmbedTypeKeys.MENTION_RAID === notificationType) {
            let fromNowResult;
            if (null != result2.raidDatetime) {
              const obj17 = _modDef2173(result2.raidDatetime);
              fromNowResult = obj17.fromNow();
            }
            const obj2 = { subtitleLeft: fromNowResult, header: intl7.string(intl21.t.C2uIXE), headerColor: processColorOrThrow5(internal5.resolveSemanticColor(theme, nativeDefault.colors.TEXT_FEEDBACK_CRITICAL)), headerIconURL: resolveAssetSource3(tmpResult40.makeSource(AssetRegistryDefault)).uri, headerIconColor: processColorOrThrow6(internal6.resolveSemanticColor(theme, nativeDefault.colors.TEXT_FEEDBACK_CRITICAL)), body: intl8.string(intl21.t.SWIWEV), shouldShowActions: false };
            intl7 = intl21.intl;
            processColorOrThrow5 = react_native.processColorOrThrow;
            react_native;
            internal5 = nativeDefault.internal;
            resolveAssetSource3 = React3.resolveAssetSource;
            tmpResult40 = AvatarUtils;
            processColorOrThrow6 = react_native.processColorOrThrow;
            react_native;
            internal6 = nativeDefault.internal;
            intl8 = intl21.intl;
            str = "";
            tmp14 = obj2;
            raidAlertResolveCTAText = stringResult;
          } else if (AutomodNotificationEmbedTypeKeys.AutomodNotificationEmbedTypeKeys.ACTIVITY_ALERTS_ENABLED === notificationType) {
            const tmpResult42 = AutomodMessageUtils;
            const userIdOfAutomodAction = tmpResult42.getUserIdOfAutomodAction(message);
            const user = UserStore.getUser(userIdOfAutomodAction);
            let member = null;
            if (null != userIdOfAutomodAction) {
              member = null;
              if (null != guildId) {
                member = GuildMemberStore.getMember(guildId, userIdOfAutomodAction);
              }
            }
            let nick1;
            if (member != null) {
              nick1 = member.nick;
            }
            if (nick1 == null) {
              let username;
              if (user != null) {
                username = user.username;
              }
              nick1 = username;
            }
            let ensureAvatarSourceResult;
            if (null != user) {
              let avatar;
              const ensureAvatarSource = utils_AvatarUtils.ensureAvatarSource;
              utils_AvatarUtils;
              if (member != null) {
                avatar = member.avatar;
              }
              if (null != avatar) {
                let guildMemberAvatarSource;
                if (null != guildId) {
                  const obj3 = { userId: user.id, avatar: member.avatar, guildId };
                  const tmpResult44 = AvatarUtils;
                  guildMemberAvatarSource = tmpResult44.getGuildMemberAvatarSource(obj3, user);
                }
                ensureAvatarSourceResult = ensureAvatarSource(guildMemberAvatarSource);
              }
              guildMemberAvatarSource = user.getAvatarSource(guildId, false, 16);
            }
            const obj4 = { header: intl4.string(intl21.t.lVLiFp), headerColor: processColorOrThrow3(internal3.resolveSemanticColor(theme, nativeDefault.colors.TEXT_FEEDBACK_POSITIVE)), headerIconURL: resolveAssetSource2(tmpResult46.makeSource(AssetRegistryDefault2)).uri, headerIconColor: processColorOrThrow4(internal4.resolveSemanticColor(theme, nativeDefault.colors.TEXT_FEEDBACK_POSITIVE)), body: intl5.string(intl21.t["QV/8u5"]), shouldShowActions: false, subtitleRight: obj16.fromNow(), subtitleLeft: intl6.string(intl21.t.qlFrXW), enabledByAvatarURL: uri, enabledByUsername: nick1, enabledByColor: tmp37 };
            intl4 = intl21.intl;
            processColorOrThrow3 = react_native.processColorOrThrow;
            react_native;
            internal3 = nativeDefault.internal;
            resolveAssetSource2 = React3.resolveAssetSource;
            tmpResult46 = AvatarUtils;
            processColorOrThrow4 = react_native.processColorOrThrow;
            react_native;
            internal4 = nativeDefault.internal;
            intl5 = intl21.intl;
            obj16 = _modDef2173(message.timestamp);
            intl6 = intl21.intl;
            uri = undefined;
            if (ensureAvatarSourceResult != null) {
              uri = ensureAvatarSourceResult.uri;
            }
            let colorString1;
            if (member != null) {
              colorString1 = member.colorString;
            }
            tmp37 = undefined;
            if (null != colorString1) {
              tmp37 = _false(member.colorString);
            }
            str = "";
            tmp14 = obj4;
            raidAlertResolveCTAText = stringResult;
          } else if (AutomodNotificationEmbedTypeKeys.AutomodNotificationEmbedTypeKeys.INTERACTION_BLOCKED === notificationType) {
            const obj5 = { header: intl2.string(intl21.t["2qTBw/"]), headerColor: processColorOrThrow(internal.resolveSemanticColor(theme, nativeDefault.colors.TEXT_SUBTLE)), headerIconURL: resolveAssetSource(tmpResult49.makeSource(AssetRegistryDefault)).uri, headerIconColor: processColorOrThrow2(internal2.resolveSemanticColor(theme, nativeDefault.colors.TEXT_SUBTLE)), body: intl3.string(intl21.t.Dc9wCp), shouldShowActions: false };
            intl2 = intl21.intl;
            processColorOrThrow = react_native.processColorOrThrow;
            react_native;
            internal = nativeDefault.internal;
            resolveAssetSource = React3.resolveAssetSource;
            tmpResult49 = AvatarUtils;
            processColorOrThrow2 = react_native.processColorOrThrow;
            react_native;
            internal2 = nativeDefault.internal;
            intl3 = intl21.intl;
            str = "";
            tmp14 = obj5;
            raidAlertResolveCTAText = stringResult;
          } else {
            const obj6 = { header: intl19.string(intl21.t.VdZCcC), headerColor: processColorOrThrow9(internal9.resolveSemanticColor(theme, nativeDefault.colors.TEXT_SUBTLE)), headerIconURL: resolveAssetSource6(tmpResult52.makeSource(AssetRegistryDefault)).uri, headerIconColor: processColorOrThrow10(internal10.resolveSemanticColor(theme, nativeDefault.colors.TEXT_SUBTLE)), body: intl20.string(intl21.t["NxHYX/"]), shouldShowActions: false };
            intl19 = intl21.intl;
            processColorOrThrow9 = react_native.processColorOrThrow;
            react_native;
            internal9 = nativeDefault.internal;
            resolveAssetSource6 = React3.resolveAssetSource;
            tmpResult52 = AvatarUtils;
            processColorOrThrow10 = react_native.processColorOrThrow;
            react_native;
            internal10 = nativeDefault.internal;
            intl20 = intl21.intl;
            str = "";
            tmp14 = obj6;
            raidAlertResolveCTAText = stringResult;
          }
        }
      }
      let fromNowResult1;
      if (null != result2.raidDatetime) {
        const obj20 = _modDef2173(result2.raidDatetime);
        fromNowResult1 = obj20.fromNow();
      }
      const raidType = result2.raidType;
      let str2 = "";
      const DM_RAID = AutomodRaidAlertTypes.AutomodRaidAlertTypes.DM_RAID;
      if (null != result2.raidDatetime) {
        const _Date = Date;
        const self = this;
        const self2 = this;
        const toLocaleString = new Date(result2.raidDatetime).toLocaleString;
        const date = new Date(result2.raidDatetime);
        str2 = toLocaleString(intl21.intl.currentLocale, GuildAntiRaidUtils.DATE_CONFIG);
      }
      const intl9 = intl21.intl;
      const formatToPlainString = intl9.formatToPlainString;
      const t = intl21.t;
      if (raidType === DM_RAID) {
        const obj7 = { dmsSent: result2.dmsSent };
        formatToPlainStringResult = formatToPlainString(t["5C8Mh3"], obj7);
      } else {
        const obj8 = { joinCount: result2.joinAttempts };
        formatToPlainStringResult = formatToPlainString(t["4ylIiu"], obj8);
      }
      const obj9 = { subtitleLeft: formatToPlainStringResult, severity: formatToPlainStringResult, subtitleRight: fromNowResult1, startTime: fromNowResult1, header: stringResult1, headerColor: processColorOrThrow7(internal7.resolveSemanticColor(theme, nativeDefault.colors.TEXT_FEEDBACK_CRITICAL)), headerIconURL: resolveAssetSource4(tmpResult55.makeSource(importDefault(raidType === DM_RAID ? 8501 : 6945))).uri, headerIconColor: processColorOrThrow8(internal8.resolveSemanticColor(theme, nativeDefault.colors.TEXT_FEEDBACK_CRITICAL)), body: intl11.formatToPlainString(intl21.t["4QIIZl"], obj10), shouldShowActions: true };
      const intl10 = intl21.intl;
      const string = intl10.string;
      const t2 = intl21.t;
      if (raidType === DM_RAID) {
        stringResult1 = string(t2["8+lHUb"]);
      } else {
        stringResult1 = string(t2.xMwcwV);
      }
      processColorOrThrow7 = react_native.processColorOrThrow;
      react_native;
      internal7 = nativeDefault.internal;
      resolveAssetSource4 = React3.resolveAssetSource;
      tmpResult55 = AvatarUtils;
      processColorOrThrow8 = react_native.processColorOrThrow;
      react_native;
      internal8 = tmp54(575).internal;
      intl11 = intl21.intl;
      obj10 = { dateTime: str2 };
      const intl12 = intl21.intl;
      str = intl12.string(intl21.t.ufawcw);
      const tmpResult57 = AutomodMessageUtils;
      raidAlertResolveCTAText = tmpResult57.getRaidAlertResolveCTAText(result2.resolvedReason);
      tmp14 = obj9;
    }
    let uri1 = null;
    if (null != guildId) {
      utils_AvatarUtils;
      if (null != guildMemberAvatar) {
        let guildMemberAvatarSource1;
        if (null != guildId) {
          const obj11 = { userId: author.id, avatar: guildMemberAvatar, guildId };
          const tmpResult59 = AvatarUtils;
          guildMemberAvatarSource1 = tmpResult59.getGuildMemberAvatarSource(obj11, author);
        }
        uri1 = tmp59(guildMemberAvatarSource1).uri;
      }
      guildMemberAvatarSource1 = author.getAvatarSource(undefined);
    }
    let member1 = null;
    if (null != guildId) {
      member1 = GuildMemberStore.getMember(guildId, author.id);
    }
    let roleIcon;
    if (null != iconRoleId) {
      if (null != guildId) {
        const obj12 = { guildId, roleId: iconRoleId, size: 18 };
        const tmpResult60 = getRoleIcon;
        roleIcon = tmpResult60.getRoleIcon(obj12);
      }
    }
    const obj13 = { roleIcon, authorId: author.id, username: intl13.string(intl21.t.hG1StD), avatarURL: ensureAvatarSource2(makeSource(tmpResult63.getAutomodAvatarURL())).uri, colorString: _false(tmp70), autoModerationContext: obj14 };
    const merged = Object.assign(createCommonMessageDefault(message));
    intl13 = intl21.intl;
    ensureAvatarSource2 = utils_AvatarUtils.ensureAvatarSource;
    utils_AvatarUtils;
    makeSource = AvatarUtils.makeSource;
    AvatarUtils;
    tmpResult63 = utils_AvatarUtils;
    obj14 = { headerText: str, headerBadgeText: intl14.string(intl21.t["70CJbT"]), keywordDisplayText: str3, message: obj18, notification: tmp14, ruleDisplayText: intl16.formatToPlainString(intl21.t.ZoOyKB, obj19), reasonDisplayText: formatToPlainString2Result, actionsIconURL: resolveAssetSource5(tmpResult68.makeSource(importDefault(result1 ? 8504 : 8505))).uri, actionsText: string2Result, feedbackText: raidAlertResolveCTAText };
    intl14 = intl21.intl;
    str3 = "";
    tmp70 = colorString;
    if (null != keyword) {
      const intl15 = intl21.intl;
      const obj15 = { keyword };
      str3 = intl15.formatToPlainString(intl21.t.SYIUTR, obj15);
    }
    if (flaggedMessageId == null) {
      flaggedMessageId = message.id;
    }
    obj18 = { id: flaggedMessageId, channelId: id, guildId, userId: author.id, channelName, username: nick, usernameColor: tmp75, roleColor: _false(tmp78), shouldShowRoleDot: "dot" === roleStyle && null != colorString, colorString: tmp69Result2, avatarURL: uri1, content, communicationDisabled: tmpResult65.isMemberCommunicationDisabled(member1), timestamp: tmpResult66.accessibilityLabelCalendarFormat(message.timestamp) };
    id = undefined;
    if (embedChannel != null) {
      id = embedChannel.id;
    }
    if (id == null) {
      id = embedChannelId;
    }
    if (id == null) {
      id = message.channel_id;
    }
    channelName = undefined;
    if (canResult) {
      if (null == quarantineType) {
        if (null != embedChannel) {
          const tmpResult64 = useChannelName;
          channelName = tmpResult64.computeChannelName(embedChannel, UserStore, RelationshipStore);
        }
      }
    }
    tmp75 = defaultUsernameColor;
    if ("username" === roleStyle) {
      let tmp69Result = tmp69(colorString);
      if (tmp69Result == null) {
        tmp69Result = defaultUsernameColor;
      }
      tmp75 = tmp69Result;
    }
    tmp69Result2 = tmp69(colorString);
    tmp78 = colorString;
    if (tmp69Result2 == null) {
      tmp69Result2 = defaultUsernameColor;
    }
    tmpResult65 = CommunicationDisabledUtils;
    tmpResult66 = DateUtils;
    intl16 = intl21.intl;
    formatToPlainString2Result = null;
    obj19 = { ruleName };
    if (null != quarantineType) {
      const intl17 = intl21.intl;
      const formatToPlainString2 = intl17.formatToPlainString;
      const obj21 = { reason: tmpResult67.getQuarantineReasonString(quarantineType) };
      const v26bB2M = intl21.t["26bB2M"];
      tmpResult67 = AutomodMessageUtils;
      formatToPlainString2Result = formatToPlainString2(v26bB2M, obj21);
    }
    resolveAssetSource5 = React3.resolveAssetSource;
    tmpResult68 = AvatarUtils;
    const intl18 = intl21.intl;
    const string2 = intl18.string;
    const t3 = intl21.t;
    if (result1) {
      string2Result = string2(t3.UgXhdn);
    } else {
      string2Result = string2(t3.DEoVWZ);
    }
    return obj13;
  } else {
    return null;
  }
}
