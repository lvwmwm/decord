// Module ID: 12146
// Function ID: 12147
// Name: handleMessagesTapLink
// Dependencies: [5, 10048, 2172, 8497, 11782, 1409, 5162, 5929, 6238, 1390, 1071, 1506, 5168, 5982, 1113, 12147, 6055, 5940, 12148, 9490, 9485, 8052, 12022, 5882, 5740, 9460, 2126, 6144, 12154, 12184, 10765, 12185, 6133, 7764, 12186, 1633, 12187, 6616, 1100, 8576, 12190, 12213, 6021, 2]
// Exports: handleMessagesTapLink

// Module 12146 (handleMessagesTapLink)
import router_utils from "router_utils" /* 1100 */;
import ThreadConstants from "ThreadConstants" /* 1113 */;
import AppLauncherNativeConstants from "AppLauncherNativeConstants" /* 1506 */;
import KeyboardTypes from "KeyboardTypes" /* 1633 */;
import asyncRequire from "asyncRequire" /* 2126 */;
import ChannelConstants from "ChannelConstants" /* 5168 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5882 */;
import PushNotificationConstants from "PushNotificationConstants" /* 5982 */;
import parseURLDefault from "parseURL" /* 6055 */;
import MessageActionCreatorsDefault from "MessageActionCreators" /* 6133 */;
import SelectedChannelActionCreatorsDefault from "SelectedChannelActionCreators" /* 6144 */;
import useMessageAuthor from "useMessageAuthor" /* 6616 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7764 */;
import MaskedLinkUtils from "MaskedLinkUtils" /* 8052 */;
import GuildRoleSubscriptionSystemMessageUtils from "GuildRoleSubscriptionSystemMessageUtils" /* 8576 */;
import GameProfileActionCreators from "GameProfileActionCreators" /* 9485 */;
import GameProfileAnalyticUtils from "GameProfileAnalyticUtils" /* 9490 */;
import ApplicationCommandIndexStore from "ApplicationCommandIndexStore" /* 10048 */;
import showChatGDMCustomizeActionSheetDefault from "showChatGDMCustomizeActionSheet" /* 10765 */;
import isAlertOrActionSheetOpen from "isAlertOrActionSheetOpen" /* 12022 */;
import MarkupReactLinkUtils from "MarkupReactLinkUtils" /* 12147 */;
import StreamActionCreators from "StreamActionCreators" /* 12154 */;
import openPinnedMessagesDefault from "openPinnedMessages" /* 12184 */;
import GuildAutomodMessageActionCreators from "GuildAutomodMessageActionCreators" /* 12185 */;
import ApplicationInteractionInfoUtils from "ApplicationInteractionInfoUtils" /* 12186 */;
import showExecutedApplicationCommandPopoutDefault from "showExecutedApplicationCommandPopout" /* 12187 */;
import GuildHighlightsNotificationsActionCreators from "GuildHighlightsNotificationsActionCreators" /* 12190 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ApplicationStore from "ApplicationStore" /* 2172 */;
import GuildAutomodMessageStore from "GuildAutomodMessageStore" /* 8497 */;
import SummaryStore from "SummaryStore" /* 11782 */;
import UserRecord from "UserRecord" /* 1409 */;
import ChannelStore from "ChannelStore" /* 5162 */;
import InviteStore from "InviteStore" /* 5929 */;
import MessageStore from "MessageStore" /* 6238 */;
import UserStore from "UserStore" /* 1390 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let closure_3;

let closure_14;
let closure_15;
let map1;
function handleMessagesTapURLLink(data, channelId) {
  let isLinkTrustedResult;
  let obj3;
  let flag = null != data.url && "" !== data.url;
  if (flag) {
    const node = data.node;
    let flag2 = false;
    if (null != node) {
      flag2 = false;
      obj = MarkupReactLinkUtils;
      const tmp2 = require;
      if (obj.isLinkTrusted(node)) {
        const payload = parseURLDefault(tmp).payload;
        flag2 = false;
        const tmp4 = importDefault;
        if (payload.type === constants2.INVITE) {
          flag2 = false;
          if (null != payload.inviteCode) {
            const invite = InviteStore.getInvite(payload.inviteCode);
            let num = null == invite;
            if (!num) {
              const tmp2Result = tmp2(5940);
              num = !tmp2Result.isGuildScheduledEventInviteEmbed(invite);
            }
            if (!num) {
              tmp4(12148)(invite);
              num = 0;
            }
            flag2 = !num;
          }
        }
      }
    }
    if (!flag2) {
      const payload2 = parseURLDefault(data.url).payload;
      let flag3 = false;
      if (payload2.type === constants2.GAME_PROFILE) {
        const gameId = payload2.gameId;
        let tmp13;
        if (null != channelId) {
          if (null != data.messageId) {
            const message = MessageStore.getMessage(channelId, data.messageId);
            let id;
            if (message != null) {
              id = message.author.id;
            }
            tmp13 = id;
          }
        }
        const GameProfileSources = GameProfileAnalyticUtils.GameProfileSources;
        const obj2 = { gameId, source: GameProfileSources.Deeplink, sourceUserId: tmp13, gameProfileModalChecks: obj3 };
        obj3 = { shouldOpenGameProfile: true, gameId };
        const _default = GameProfileActionCreators.default;
        _default.openGameProfileModal(obj2);
        flag3 = true;
      }
      flag2 = flag3;
    }
    flag = true;
    if (!flag2) {
      const obj4 = { href: data.url, trusted: isLinkTrustedResult, messageId: data.messageId, channelId };
      isLinkTrustedResult = null != data.node;
      const handleClick = MaskedLinkUtils.handleClick;
      MaskedLinkUtils;
      const tmp19 = require;
      if (isLinkTrustedResult) {
        const tmp19Result = tmp19(12147);
        isLinkTrustedResult = tmp19Result.isLinkTrusted(data.node);
      }
      handleClick(obj4);
      flag = true;
    }
  }
  return flag;
}
let obj = function _jumpToMessageOrToast() {
  obj = _asyncToGenerator(async (channelId, messageId, returnMessageId) => {
    let c4 = 0;
    let c5 = 0;
    return (async (arg0, value, arg2) => {
      let obj3;
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp2 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              return { value, done: true };
            } else {
              closure_3 = tmp3;
              c4 = 1;
              c5 = 1;
              const obj5 = { channelId, messageId, flash: true, returnMessageId };
              const obj6 = { value: obj3.jumpToMessage(obj5), done: false };
              obj3 = MessageActionCreatorsDefault;
              return obj6;
            }
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            return { value, done: true };
          } else {
            if (false === value) {
              obj = closure_131_0(closure_131_2[42]);
              const result = obj.presentMessageJumpLoadFailed();
            }
            c5 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp13) {
          c5 = 3;
          throw tmp13;
        }
      }
    })();
  });
  return obj(...arguments);
};
const getSection = ApplicationCommandIndexStore.getSection;
({ AnalyticsLocations: map1, LinkingTypes: closure_14, Routes: closure_15 } = Constants);
const AppLauncherRouteName = AppLauncherNativeConstants.AppLauncherRouteName;
const StaticChannelRoute = ChannelConstants.StaticChannelRoute;
const NotificationTypes = PushNotificationConstants.NotificationTypes;
const constants3 = ThreadConstants.OpenThreadAnalyticsLocations;
let result = size.fileFinishedImporting("modules/messages/native/handlers/handleMessagesTapLink.tsx");

export { handleMessagesTapURLLink };
export function handleMessagesTapLink(tapLinkData) {
  let TOP_MESSAGE_PUSH;
  let chatInputRef;
  let guildId;
  let items;
  let message;
  let messageChannel;
  let obj15;
  let obj19;
  let obj22;
  let obj24;
  let tmp111Result;
  let tmp1152;
  let tmp63;
  function jumpToMessageOrToast() {
    return obj(...arguments);
  }
  ({ chatInputRef, message, messageChannel } = tapLinkData);
  const data = tapLinkData.tapLinkData.data;
  if (true === tapLinkData.allowWithinModal) {
    let id;
    const tmp5 = handleMessagesTapURLLink;
    if (messageChannel != null) {
      id = messageChannel.id;
    }
    if (!tmp5(data, id)) {
      if (null != data.action) {
        switch (data.action) {
          case "bindUserMenu":
          {
            const obj3 = { userId: null, channelId: null, messageId: null };
            ({ userId: obj16.userId, messageChannelId: obj16.channelId, messageId: obj16.messageId } = data);
            showUserProfileActionSheetDefault(obj3);
            break;
          }
          case "bindGuildMenu":
          {
            if (null != data.messageReference) {
              const guild_id = data.messageReference.guild_id;
              if (null != guild_id) {
                const openLazy = ActionSheetActionCreatorsDefault.openLazy;
                const _HermesInternal = HermesInternal;
                ActionSheetActionCreatorsDefault;
                const obj6 = { guildId: guild_id };
                const tmp96 = asyncRequire(9460, dependencyMap.paths);
                openLazy(tmp96, "GuildProfileActionSheet:" + guild_id, obj6);
              }
            }
            break;
          }
          case "bindJoinStream":
          {
            const stream = data.stream;
            if (null != stream) {
              const obj13 = SelectedChannelActionCreatorsDefault;
              const voiceChannel = obj13.selectVoiceChannel(stream.channelId);
              const obj14 = StreamActionCreators;
              const result = obj14.watchStreamAndTransitionToStream(stream);
            }
            break;
          }
          case "bindOpenPins":
          {
            openPinnedMessagesDefault(data.messageChannelId, "pinned-message-system-message");
            break;
          }
          case "bindOpenGdmCustomizeActionSheet":
          {
            const obj7 = { channelId: data.messageChannelId };
            showChatGDMCustomizeActionSheetDefault(obj7);
            break;
          }
          case "bindDismissMessage":
          {
            const message3 = data.message;
            let id1;
            const getMessage = GuildAutomodMessageStore.getMessage;
            if (message3 != null) {
              id1 = message3.id;
            }
            const message1 = getMessage(id1);
            let isBlockedEdit;
            if (message1 != null) {
              isBlockedEdit = message1.isBlockedEdit;
            }
            if (isBlockedEdit) {
              const message4 = data.message;
              let id2;
              const removeAutomodMessageNotice = GuildAutomodMessageActionCreators.removeAutomodMessageNotice;
              GuildAutomodMessageActionCreators;
              if (message4 != null) {
                id2 = message4.id;
              }
              const result1 = removeAutomodMessageNotice(id2);
            } else {
              const obj11 = MessageActionCreatorsDefault;
              const result2 = obj11.dismissAutomatedMessage(data.message);
            }
            break;
          }
          case "bindTapUsername":
          {
            const obj8 = { userId: null, channelId: null, messageId: null, sourceAnalyticsLocations: items };
            ({ userId: obj10.userId, messageChannelId: obj10.channelId, messageId: obj10.messageId } = data);
            items = [];
            const tmp67 = showUserProfileActionSheetDefault;
            items[0] = AnalyticsLocationDefault.USERNAME;
            tmp67(obj8);
            break;
          }
          case "bindTapCommandName":
          {
            let interaction;
            if (message != null) {
              interaction = message.interaction;
            }
            if (null != interaction) {
              if (null != messageChannel) {
                const user = UserStore.getUser(data.userId);
                if (null != user) {
                  const obj18 = ApplicationInteractionInfoUtils;
                  if (obj18.isPrimaryEntryPointCommandMessage(message)) {
                    if (null != message.applicationId) {
                      const channel = ChannelStore.getChannel(data.messageChannelId);
                      if (null != channel) {
                        const obj9 = { channel, type: "channel" };
                        const tmp119 = getSection(obj9, message.applicationId);
                        const descriptor = tmp119.descriptor;
                        let application;
                        if (descriptor != null) {
                          application = descriptor.application;
                        }
                        if (null != application) {
                          if (chatInputRef != null) {
                            const current4 = chatInputRef.current;
                            if (current4 != null) {
                              const openCustomKeyboard3 = current4.openCustomKeyboard;
                              const obj12 = { type: KeyboardTypes.KeyboardTypes.APP_LAUNCHER, context: obj15 };
                              const isGuildInstalled = tmp119.isGuildInstalled;
                              obj15 = { initialRouteName: AppLauncherRouteName.APPLICATION_VIEW, initiallyExpanded: true, application: tmp119.descriptor.application, installOnDemand: tmp63 };
                              tmp63 = !isGuildInstalled && !tmp119.isUserInstalled;
                              openCustomKeyboard3(obj12);
                            }
                          }
                        } else if (chatInputRef != null) {
                          const current3 = chatInputRef.current;
                          if (current3 != null) {
                            const openCustomKeyboard2 = current3.openCustomKeyboard;
                            const obj17 = { type: KeyboardTypes.KeyboardTypes.APP_LAUNCHER, context: obj19 };
                            obj19 = { initialRouteName: AppLauncherRouteName.APPLICATION_VIEW, initiallyExpanded: true, applicationId: message.applicationId, installOnDemand: true };
                            openCustomKeyboard2(obj17);
                          }
                        }
                      }
                    }
                  } else {
                    let author;
                    if (message != null) {
                      author = message.author;
                    }
                    if (null != author) {
                      const obj20 = { author: tmp111Result.getUserAuthor(message.interaction.user, messageChannel), channelId: data.messageChannelId, chatInputRef, messageId: data.messageId, user, applicationUser: tmp1152, guildId, messageType: data.messageType };
                      const tmp114 = showExecutedApplicationCommandPopoutDefault;
                      let author1;
                      tmp111Result = useMessageAuthor;
                      const tmp115 = UserRecord;
                      if (message != null) {
                        author1 = message.author;
                      }
                      const self = this;
                      const self2 = this;
                      tmp1152 = new tmp115(author1);
                      guildId = messageChannel.getGuildId();
                      tmp114(obj20);
                    }
                  }
                }
              }
            }
            break;
          }
          case "bindTapActivityText":
          {
            const application1 = ApplicationStore.getApplication(data.applicationUserId);
            if (chatInputRef != null) {
              const current2 = chatInputRef.current;
              if (current2 != null) {
                let obj23;
                const openCustomKeyboard = current2.openCustomKeyboard;
                if (null == application1) {
                  const obj21 = { type: KeyboardTypes.KeyboardTypes.APP_LAUNCHER, context: obj22 };
                  obj23 = obj21;
                  obj22 = { initialRouteName: AppLauncherRouteName.APPLICATION_VIEW, applicationId: data.applicationUserId, initiallyExpanded: true };
                } else {
                  obj23 = { type: KeyboardTypes.KeyboardTypes.APP_LAUNCHER, context: obj24 };
                  obj24 = { initialRouteName: AppLauncherRouteName.APPLICATION_VIEW, application: application1, initiallyExpanded: true };
                }
                openCustomKeyboard(obj23);
              }
            }
            break;
          }
          case "bindOpenThreadChannel":
          {
            const channel1 = ChannelStore.getChannel(data.threadId);
            if (null != channel1) {
              let guild_id1;
              if (channel1 != null) {
                guild_id1 = channel1.guild_id;
              }
              tmp(guild_id1, channel1.id, constants3.EMBED);
            }
            break;
          }
          case "bindJumpToMessage":
          {
            !jumpToMessageOrToast(data.targetChannelId, data.targetMessageId, data.messageId);
            break;
          }
          case "bindOpenRoleSubscriptionOverview":
          {
            const obj4 = router_utils;
            obj4.transitionTo(closure_15.CHANNEL(data.guildId, StaticChannelRoute.ROLE_SUBSCRIPTIONS));
            const obj5 = GuildRoleSubscriptionSystemMessageUtils;
            const result3 = obj5.trackRoleSubscriptionPurchaseMessageTierClick(data.guildId, data.channelId, data.messageId, data.roleSubscriptionListingId);
            break;
          }
          case "bindUserSurvey":
          {
            let message2;
            let notificationType;
            const channel2 = ChannelStore.getChannel(data.message.channel_id);
            let guild_id2;
            if (channel2 != null) {
              guild_id2 = channel2.guild_id;
            }
            if (null != guild_id2) {
              const notificationType2 = data.notificationType;
              if (NotificationTypes.TRENDING_CONTENT_PUSH === notificationType2) {
                ({ message: message2, notificationType } = data);
                const MESSAGE_EMBED = map1.MESSAGE_EMBED;
                const openGuildHighlightNotificationForPush = GuildHighlightsNotificationsActionCreators.openGuildHighlightNotificationForPush;
                const selectedSummaryResult = SummaryStore.selectedSummary(data.message.channel_id);
                let str2;
                if (selectedSummaryResult != null) {
                  str2 = selectedSummaryResult.id;
                }
                if (str2 == null) {
                  str2 = "unknown";
                }
                const obj25 = { summary_id: str2 };
                const result4 = openGuildHighlightNotificationForPush(guild_id2, message2, notificationType, MESSAGE_EMBED, obj25);
              } else if (NotificationTypes.TOP_MESSAGE_PUSH === notificationType2) {
                const obj2 = GuildHighlightsNotificationsActionCreators;
                const result5 = obj2.openGuildHighlightNotificationForPush(guild_id2, data.message, data.notificationType, map1.MESSAGE_EMBED);
              } else {
                const obj41 = { location: map1.MESSAGE_EMBED, messageId: data.message.id, notificationType: TOP_MESSAGE_PUSH };
                TOP_MESSAGE_PUSH = data.notificationType;
                const tmp105 = asyncRequire(12213, dependencyMap.paths);
                const openLazy2 = ActionSheetActionCreatorsDefault.openLazy;
                ActionSheetActionCreatorsDefault;
                if (TOP_MESSAGE_PUSH == null) {
                  TOP_MESSAGE_PUSH = tmp102.TOP_MESSAGE_PUSH;
                }
                openLazy2(tmp105, "NotificationSurvey", obj41);
              }
            }
            break;
          }
          case "bindInsertText":
          {
            if (chatInputRef != null) {
              const current = chatInputRef.current;
              if (current != null) {
                let flag = data.addSpace;
                const insertText = current.insertText;
                const text = data.text;
                if (flag == null) {
                  flag = true;
                }
                insertText(text, null, flag);
              }
            }
            break;
          }
        }
      }
    }
  } else {
    obj = isAlertOrActionSheetOpen;
  }
}
