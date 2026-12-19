// Module ID: 12216
// Function ID: 12217
// Name: MessagesHandlers
// Dependencies: [109, 5, 32, 2173, 8512, 12178, 11851, 7736, 11202, 5938, 8718, 9779, 8511, 11969, 5233, 8710, 502, 5151, 12111, 5212, 5163, 5926, 7873, 6235, 5231, 5688, 5203, 5669, 7872, 8515, 1391, 8489, 1071, 11852, 5939, 1393, 8113, 1113, 7761, 12217, 12219, 2127, 12275, 12276, 12444, 12445, 8566, 9206, 7773, 1114, 9192, 11241, 12537, 5736, 12542, 8385, 12544, 12343, 6051, 5937, 12344, 12342, 11803, 11804, 11517, 1382, 8633, 7845, 11366, 8631, 12545, 9460, 5879, 11, 12547, 12548, 12320, 12322, 11968, 6248, 12388, 8555, 5738, 5739, 12412, 1100, 12397, 6693, 6160, 5687, 8496, 8552, 12553, 5689, 12554, 8010, 1409, 12555, 12565, 11040, 12566, 12567, 12568, 11034, 12569, 6015, 12570, 12572, 11080, 5927, 9230, 10807, 1633, 9823, 9809, 6178, 9815, 9829, 5929, 8062, 12587, 12601, 10635, 12604, 11859, 9088, 12605, 12607, 12608, 12653, 12658, 12660, 5950, 5931, 12711, 12719, 12723, 1259, 5970, 5998, 8077, 6141, 7790, 10074, 12345, 6949, 10367, 5875, 12115, 12724, 6089, 8341, 12725, 10558, 12726, 5834, 1267, 10744, 6018, 12728, 575, 9528, 12730, 6040, 12731, 6130, 6239, 2125, 5734, 8759, 12733, 12735, 12738, 12220, 12739, 8582, 12817, 8083, 8613, 8611, 12818, 12823, 12857, 12858, 5867, 7768, 6017, 12869, 12870, 5872, 9087, 12871, 12872, 8745, 8107, 5964, 12874, 12413, 8993, 8987, 12901, 12904, 12907, 8315, 8551, 10768, 12354, 12928, 12929, 12930, 9099, 12931, 12934, 12937, 13260, 13268, 13271, 2]

// Module 12216 (MessagesHandlers)
import SnowflakeUtilsDefault from "SnowflakeUtils" /* 11 */;
import nativeDefault from "native" /* 575 */;
import router_utils from "router_utils" /* 1100 */;
import ThreadConstants from "ThreadConstants" /* 1113 */;
import intl4 from "intl" /* 1114 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import PlatformUtils from "PlatformUtils" /* 1382 */;
import Server from "Server" /* 2125 */;
import asyncRequire from "asyncRequire" /* 2127 */;
import AppAnalyticsUtilsDefault from "AppAnalyticsUtils" /* 5687 */;
import AlertActionCreatorsDefault from "AlertActionCreators" /* 5734 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import haptics_HapticFeedbackTypesDefault from "haptics/HapticFeedbackTypes" /* 5739 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5875 */;
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5879 */;
import InviteCodeUtils from "InviteCodeUtils" /* 5927 */;
import CodedLink from "CodedLink" /* 5929 */;
import ExperimentEmbedUtils from "ExperimentEmbedUtils" /* 5931 */;
import InviteTypeUtils from "InviteTypeUtils" /* 5937 */;
import GuildScheduledEventStore2 from "GuildScheduledEventStore" /* 5938 */;
import Constants2 from "Constants" /* 5939 */;
import conjureProjectLink from "conjureProjectLink" /* 5950 */;
import AgeGateUtils from "AgeGateUtils" /* 5970 */;
import SpoilerChannelUtils from "SpoilerChannelUtils" /* 5998 */;
import LinkingDefault from "Linking" /* 6015 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6018 */;
import CircleInformationIcon from "CircleInformationIcon" /* 6040 */;
import openPremiumPlanSelectionActionSheetDefault from "openPremiumPlanSelectionActionSheet" /* 6089 */;
import MessageActionCreatorsDefault from "MessageActionCreators" /* 6130 */;
import BoostingActionCreatorsAll from "BoostingActionCreators" /* 6160 */;
import InteractionComponentUtils from "InteractionComponentUtils" /* 6239 */;
import InteractionComponentTypes from "InteractionComponentTypes" /* 6248 */;
import canEditMessageDefault from "canEditMessage" /* 6693 */;
import EmailVerificationModalActionCreatorsDefault from "EmailVerificationModalActionCreators" /* 6949 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7761 */;
import GuildCapUpsellHooks from "GuildCapUpsellHooks" /* 7790 */;
import ThreadHooks from "ThreadHooks" /* 7845 */;
import InstantInviteActionCreators from "InstantInviteActionCreators" /* 8062 */;
import StageChannelModalActionCreators from "StageChannelModalActionCreators" /* 8077 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 8107 */;
import SafetyHubConstants from "SafetyHubConstants" /* 8113 */;
import RowGeneratorConstants from "RowGeneratorConstants" /* 8489 */;
import AutomodMessageUtils from "AutomodMessageUtils" /* 8496 */;
import MessageAccessibilityActions from "MessageAccessibilityActions" /* 8551 */;
import canAddNewReactionsDefault from "canAddNewReactions" /* 8555 */;
import WelcomeCTAUtils from "WelcomeCTAUtils" /* 8582 */;
import GuildAntiRaidUtils from "GuildAntiRaidUtils" /* 8611 */;
import GuildAntiRaidTypes from "GuildAntiRaidTypes" /* 8613 */;
import PublicGuildsUtils from "PublicGuildsUtils" /* 8631 */;
import isCrosspostDefault from "isCrosspost" /* 8633 */;
import InteractionUtils from "InteractionUtils" /* 8759 */;
import openMediaModal from "openMediaModal" /* 8987 */;
import MediaSourceUtil from "MediaSourceUtil" /* 8993 */;
import ForwardModalUtils from "ForwardModalUtils" /* 9099 */;
import PrivateChannelCallUtils from "PrivateChannelCallUtils" /* 9206 */;
import PremiumUpsellUtilsDefault from "PremiumUpsellUtils" /* 10074 */;
import openBlockedPaymentsCountryActionSheetDefault from "openBlockedPaymentsCountryActionSheet" /* 10367 */;
import utils_openGiftModal from "utils/openGiftModal" /* 10558 */;
import SocialLayerStorefrontNativeActionCreators from "SocialLayerStorefrontNativeActionCreators" /* 10635 */;
import showChatGDMCustomizeActionSheetDefault from "showChatGDMCustomizeActionSheet" /* 10768 */;
import GamesActionCreatorsDefault from "GamesActionCreators" /* 11034 */;
import ActivitiesActionCreatorsDefault from "ActivitiesActionCreators" /* 11080 */;
import autocompleter_AutocompleteUtils from "autocompleter/AutocompleteUtils" /* 11366 */;
import canGoToGameOrganizationGuildDefault from "canGoToGameOrganizationGuild" /* 11859 */;
import SummaryActionCreatorsDefault from "SummaryActionCreators" /* 11968 */;
import isAlertOrActionSheetOpen from "isAlertOrActionSheetOpen" /* 12217 */;
import getRenderedMessages from "getRenderedMessages" /* 12220 */;
import MessageDataSnowflakeUtils from "MessageDataSnowflakeUtils" /* 12275 */;
import ConversationNavigator from "ConversationNavigator" /* 12322 */;
import handleAcceptEventInstantInviteDefault from "handleAcceptEventInstantInvite" /* 12344 */;
import openPinnedMessagesDefault from "openPinnedMessages" /* 12354 */;
import showLongPressMessageActionSheet2 from "showLongPressMessageActionSheet" /* 12388 */;
import LongPressMessageActionSheetUtils from "LongPressMessageActionSheetUtils" /* 12397 */;
import replyToMessageDefault from "replyToMessage" /* 12412 */;
import PollsActionCreatorsDefault from "PollsActionCreators" /* 12413 */;
import contentHandlers2 from "contentHandlers" /* 12445 */;
import MarkupReactCommandRule from "MarkupReactCommandRule" /* 12537 */;
import trackRepliedMessageClickedDefault from "trackRepliedMessageClicked" /* 12547 */;
import UploadActionCreatorsDefault from "UploadActionCreators" /* 12553 */;
import getCurrentUserPresenceActivityDefault from "getCurrentUserPresenceActivity" /* 12565 */;
import trackApplicationOpenDefault from "trackApplicationOpen" /* 12569 */;
import guild_templates_GuildTemplateActionCreatorsDefault from "guild_templates/GuildTemplateActionCreators" /* 12587 */;
import build_overrides_BuildOverrideUtils from "build_overrides/BuildOverrideUtils" /* 12601 */;
import openUserProfileFromCodedLinkDefault from "openUserProfileFromCodedLink" /* 12604 */;
import trackGameOrganizationInviteJoinClickedDefault from "trackGameOrganizationInviteJoinClicked" /* 12605 */;
import openGameOrganizationJoinModalDefault from "openGameOrganizationJoinModal" /* 12608 */;
import useGuildProfileCTA from "useGuildProfileCTA" /* 12658 */;
import handleTapConjureProjectEmbedDefault from "handleTapConjureProjectEmbed" /* 12660 */;
import ExperimentEmbedPlatformUtils from "ExperimentEmbedPlatformUtils" /* 12711 */;
import ApplicationUtils from "ApplicationUtils" /* 12719 */;
import socialLayerStorefrontEmbedTap2 from "socialLayerStorefrontEmbedTap" /* 12723 */;
import PremiumGiftingIntentUtils from "PremiumGiftingIntentUtils" /* 12725 */;
import system_message_GuildRoleSubscriptionSystemMessageUtils from "system_message/GuildRoleSubscriptionSystemMessageUtils" /* 12817 */;
import showModerateUserActionSheetDefault from "showModerateUserActionSheet" /* 12823 */;
import GuildAutomodActionActionCreators from "GuildAutomodActionActionCreators" /* 12858 */;
import VoiceMessageAnalytics from "VoiceMessageAnalytics" /* 12869 */;
import MediaAnalytics from "MediaAnalytics" /* 12870 */;
import MediaChannelActionCreatorsAll from "MediaChannelActionCreators" /* 12871 */;
import jumpToReferencedMessageDefault from "jumpToReferencedMessage" /* 12928 */;
import handleForwardBreadcrumbDefault from "handleForwardBreadcrumb" /* 12929 */;
import getInlineForwardOptions from "getInlineForwardOptions" /* 12930 */;
import openSoundmojiActionSheetDefault from "openSoundmojiActionSheet" /* 12931 */;
import createAppMessageEmbed from "createAppMessageEmbed" /* 13260 */;
import previewSharedClientTheme from "previewSharedClientTheme" /* 13268 */;
import sharedClientThemeViewed from "sharedClientThemeViewed" /* 13271 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import ApplicationStore from "ApplicationStore" /* 2173 */;
import ConversationStore from "ConversationStore" /* 8512 */;
import SelectedConversationStore from "SelectedConversationStore" /* 12178 */;
import GameOrganizationInviteStore from "GameOrganizationInviteStore" /* 11851 */;
import ApplicationDirectoryApplicationsStore from "ApplicationDirectoryApplicationsStore" /* 7736 */;
import GuildIncidentsStore from "GuildIncidentsStore" /* 11202 */;
import PremiumGiftingIntentStore from "PremiumGiftingIntentStore" /* 8718 */;
import QuestStore from "QuestStore" /* 9779 */;
import ReferencedMessageStore from "ReferencedMessageStore" /* 8511 */;
import SummaryStore from "SummaryStore" /* 11969 */;
import JoinedThreadsStore from "JoinedThreadsStore" /* 5233 */;
import UserAffinitiesV2Store from "UserAffinitiesV2Store" /* 8710 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ChannelStore from "ChannelStore" /* 5151 */;
import GiftCodeStore from "GiftCodeStore" /* 12111 */;
import GuildMemberStore from "GuildMemberStore" /* 5212 */;
import GuildStore from "GuildStore" /* 5163 */;
import InviteStore from "InviteStore" /* 5926 */;
import LocalActivityStore from "LocalActivityStore" /* 7873 */;
import MessageStore from "MessageStore" /* 6235 */;
import PermissionStore from "PermissionStore" /* 5231 */;
import PresenceStore from "PresenceStore" /* 5688 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5203 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5669 */;
import SelfPresenceStore from "SelfPresenceStore" /* 7872 */;
import UploadStore from "UploadStore" /* 8515 */;
import UserStore from "UserStore" /* 1391 */;
import Constants from "Constants" /* 1071 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11852 */;
import PremiumConstants from "PremiumConstants" /* 1393 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const InstantInviteActionCreatorsDefault = InstantInviteActionCreators;
let application, applicationActivity, c1, c2, c3, channel, guild, guildScheduledEvent, handleMessagesTapLink;

let closure_39;
let closure_40;
let closure_41;
let closure_42;
let closure_43;
let closure_44;
let closure_45;
let closure_46;
let closure_47;
let closure_48;
let closure_49;
let closure_50;
let closure_51;
let closure_52;
let closure_53;
let closure_54;
let closure_55;
let closure_56;
let closure_57;
let closure_58;
let closure_59;
let closure_60;
let closure_62;
let closure_63;
let tmp;
const HapticUtils = tmp(5738);
const StageChannelActionCreators = tmp(8083);
const DoubleTapToReactUtils = tmp(8552);
const showStickerDetailActionSheet = tmp(11517);
const messages_MessagesUtils = tmp(11803);
const reactions_ReactionUtils = tmp(11804);
const ContentInventoryActionCreators = tmp(12934);
const onTapCheckpointCard = tmp(12937);
let closure_4 = ["messageId"];
let closure_5 = ["messageId"];
let closure_16 = GuildScheduledEventStore2.isGuildScheduledEventActive;
const SeparatorAction = RowGeneratorConstants.SeparatorAction;
({ ActivityActionTypes: closure_39, ActivityFlags: closure_40, AnalyticEvents: closure_41, AnalyticsGameOpenTypes: closure_42, AnalyticsLocations: closure_43, AnalyticsObjects: closure_44, AnalyticsObjectTypes: closure_45, AnalyticsPages: closure_46, AnalyticsSections: closure_47, InviteStates: closure_48, LinkingTypes: closure_49, ME: closure_50, MessageFlags: closure_51, MessageStates: closure_52, MessageTypes: closure_53, Permissions: closure_54, Routes: closure_55, UpsellTypes: closure_56, UserSettingsSections: closure_57, WebBrowserType: closure_58 } = Constants);
({ GAME_ORGANIZATION_JOIN_ACTION_SHEET_KEY: closure_59, GameOrganizationInviteStates: closure_60 } = GameOrganizationInviteConstants);
const InviteTypes = Constants2.InviteTypes;
({ PremiumTypes: closure_62, PremiumUpsellTypes: closure_63 } = PremiumConstants);
let closure_64 = SafetyHubConstants.SafetySystemNotificationCtaType;
let closure_65 = ThreadConstants.OpenThreadAnalyticsLocations;
let items = [AnalyticsLocationDefault.PREMIUM_GIFT_INTENT_CARD];
let result = size.fileFinishedImporting("modules/messages/native/MessagesHandlers.tsx");
class MessagesHandlers {
  constructor(getParams) {
    let TIER_2;
    let friendAnniversaries;
    let invite2;
    let obj = Object.create(new.target.prototype);
    obj.getMessageData = function getMessageData(messageId) {
      if (null == messageId) {
        return null;
      } else {
        const message = obj.params.getMessage(messageId);
        if (null == message) {
          return null;
        } else {
          channel = ChannelStore.getChannel(message.channel_id);
          let tmp5 = null;
          if (null != channel) {
            obj = { message, messageChannel: channel };
            tmp5 = obj;
          }
          return tmp5;
        }
      }
    };
    obj.isModalOrActionsheetObstructing = function isModalOrActionsheetObstructing() {
      obj = isAlertOrActionSheetOpen;
      return obj.isAlertOrActionSheetOpen(obj.params.selectedChannelId);
    };
    obj.handleTapImage = function handleTapImage(nativeEvent) {
      nativeEvent = nativeEvent.nativeEvent;
      const messageData = nativeEvent.getMessageData(nativeEvent.id);
      if (null != messageData) {
        const promise = obj(dependencyMap[41])(dependencyMap[40], dependencyMap.paths);
        promise.then((handleMessagesTapImage) => {
          obj = { tapImageData: nativeEvent, allowWithinModal: false, message: messageData.message, messageChannel: messageData.messageChannel, selectedChannelId: obj.params.selectedChannelId };
          const result = handleMessagesTapImage.handleMessagesTapImage(obj);
        });
      }
    };
    obj.handleTapChannel = function handleTapChannel(nativeEvent) {
      let data;
      if (!data.isModalOrActionsheetObstructing()) {
        obj = obj(dependencyMap[42]);
        data = obj.getNativeSyntheticEventData(nativeEvent).data;
        const promise = obj(dependencyMap[41])(dependencyMap[43], dependencyMap.paths);
        promise.then((handleMessagesTapChannel) => {
          let params;
          obj = {
            data,
            dismissKeyboard() {
              const current = params.getParams().chatInputRef.current;
              let dismissKeyboardResult;
              if (current != null) {
                dismissKeyboardResult = current.dismissKeyboard();
              }
              return dismissKeyboardResult;
            }
          };
          const result = handleMessagesTapChannel.handleMessagesTapChannel(obj);
        });
      }
    };
    obj.handleLongPressChannel = function handleLongPressChannel(nativeEvent) {
      if (!obj.isModalOrActionsheetObstructing()) {
        obj = MessageDataSnowflakeUtils;
        const data = obj.getNativeSyntheticEventData(nativeEvent).data;
        const promise = asyncRequire(12444, dependencyMap.paths);
        promise.then((handleMessagesLongPressChannel) => {
          obj = { data };
          const result = handleMessagesLongPressChannel.handleMessagesLongPressChannel(obj);
        });
      }
    };
    obj.handleTapAttachmentLink = function handleTapAttachmentLink(arg0) {
      if (!obj.isModalOrActionsheetObstructing()) {
        const contentHandlers = contentHandlers2.contentHandlers;
        contentHandlers.onTapAttachmentLink(arg0);
      }
    };
    obj.handleTapAttachmentTextPreview = function handleTapAttachmentTextPreview(arg0) {
      if (!obj.isModalOrActionsheetObstructing()) {
        const contentHandlers = contentHandlers2.contentHandlers;
        const result = contentHandlers.onTapAttachmentTextPreview(arg0);
      }
    };
    obj.handleLongPressAttachmentLink = function handleLongPressAttachmentLink(arg0) {
      if (!obj.isModalOrActionsheetObstructing()) {
        const contentHandlers = contentHandlers2.contentHandlers;
        const result = contentHandlers.onLongPressAttachmentLink(arg0);
      }
    };
    obj.handleTapCall = function handleTapCall(nativeEvent) {
      let intl;
      let intl2;
      obj = channel(closure_3[42]);
      const data = obj.getNativeSyntheticEventData(nativeEvent).data;
      const channelId = data.channelId;
      const messageId = data.messageId;
      channel = channel.getChannel(channelId);
      const tmp3 = null != channel && channel.isPrivate();
      if (tmp3) {
        const tmpResult = channel(closure_3[46]);
        if (tmpResult.checkIsCallActive(channelId, messageId)) {
          const tmpResult3 = channel(closure_3[47]);
          tmpResult3.handleJoinCall(channel);
        } else {
          const obj2 = { key: "CallTap", options: items, hasIcons: true };
          const obj3 = {
            label: intl.string(channel(closure_3[49]).t.focH1t),
            IconComponent: channel(closure_3[50]).PhoneCallIcon,
            onPress() {
                  obj = obj(dependencyMap[47]);
                  obj.handleStartCall(channel);
                }
          };
          const showSimpleActionSheet = channel(closure_3[48]).showSimpleActionSheet;
          channel(closure_3[48]);
          intl = tmp(tmp2[49]).intl;
          items = [obj3, ];
          const obj4 = {
            label: intl2.string(channel(closure_3[49]).t.oCqlGG),
            IconComponent: channel(closure_3[51]).VideoIcon,
            onPress() {
                  obj = obj(dependencyMap[47]);
                  obj.handleStartCall(channel, true);
                }
          };
          intl2 = tmp(tmp2[49]).intl;
          items[1] = obj4;
          const result = showSimpleActionSheet(obj2);
        }
      }
    };
    obj.handleTapMention = function handleTapMention(nativeEvent) {
      if (!obj.isModalOrActionsheetObstructing()) {
        const contentHandlers = contentHandlers2.contentHandlers;
        contentHandlers.onTapMention(nativeEvent);
      }
    };
    obj.handleTapCommandMention = function handleTapCommandMention(nativeEvent) {
      let str;
      obj = MessageDataSnowflakeUtils;
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      const commandName = nativeSyntheticEventData.commandName;
      const commandId = nativeSyntheticEventData.commandId;
      const channelId = nativeSyntheticEventData.channelId;
      const chatInputRef = obj.getParams().chatInputRef;
      let current = chatInputRef.current;
      const obj2 = {
        channelId,
        currentText: str,
        commandId,
        commandName,
        onOpenCustomKeyboard(arg0) {
          const current = chatInputRef.current;
          let openCustomKeyboardResult;
          if (current != null) {
            openCustomKeyboardResult = current.openCustomKeyboard(arg0);
          }
          return openCustomKeyboardResult;
        },
        onSetCommand() {
          obj = closure_2_1(closure_2_3[53]);
          obj.hideActionSheet();
          closure_2_1(closure_2_3[54])();
          const current = chatInputRef.current;
          const tmp = closure_2_3;
          const tmp4 = chatInputRef;
          if (current != null) {
            current.openSystemKeyboard();
          }
          const current2 = tmp4.current;
          if (current2 != null) {
            const applicationCommandManager = current2.getApplicationCommandManager();
            if (applicationCommandManager != null) {
              applicationCommandManager.setPartialCommand(commandId, commandName, closure_2_0(tmp[55]).ApplicationCommandTriggerLocations.MENTION);
            }
          }
        }
      };
      str = undefined;
      const handleTapCommandMention = MarkupReactCommandRule.handleTapCommandMention;
      if (current != null) {
        str = current.getText();
      }
      if (str == null) {
        str = "";
      }
      const result = handleTapCommandMention(obj2);
    };
    obj.handleLongPressCommandMention = function handleLongPressCommandMention(nativeEvent) {
      let commandId;
      let commandName;
      ({ commandName, commandId } = nativeEvent.nativeEvent);
      obj = obj(dependencyMap[52]);
      const result = obj.handleLongPressCommandMention(commandName, commandId);
    };
    obj.handleTapGameMention = function handleTapGameMention(nativeEvent) {
      if (!obj.isModalOrActionsheetObstructing()) {
        obj = MessageDataSnowflakeUtils;
        const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
        const promise = asyncRequire(12544, dependencyMap.paths);
        promise.then((handleMessagesTapGameMention) => {
          obj = { gameId: gameId.gameId };
          const result = handleMessagesTapGameMention.handleMessagesTapGameMention(obj);
        });
      }
    };
    obj.handleTapGuildEventLink = function handleTapGuildEventLink(node) {
      node = node.node;
      if (null != node) {
        const tmp2 = obj;
        obj = obj(dependencyMap[57]);
        if (obj.isLinkTrusted(node)) {
          const payload = require("parseURL")(tmp).payload;
          const tmp4 = importDefault;
          if (payload.type !== constants7.INVITE) {
            return false;
          } else if (null == payload.inviteCode) {
            return false;
          } else {
            invite = invite2.getInvite(payload.inviteCode);
            let tmp8 = null == invite;
            if (!tmp8) {
              const tmp2Result = tmp2(dependencyMap[59]);
              tmp8 = !tmp2Result.isGuildScheduledEventInviteEmbed(invite);
            }
            let flag = !tmp8;
            if (flag) {
              tmp4(dependencyMap[60])(invite);
              flag = true;
            }
            return flag;
          }
        }
      }
      return false;
    };
    obj.handleTapLink = function handleTapLink(nativeEvent) {
      let closure_1;
      nativeEvent = nativeEvent.nativeEvent;
      const messageData = nativeEvent.getMessageData(nativeEvent.data.messageId);
      const promise = obj(dependencyMap[41])(dependencyMap[61], dependencyMap.paths);
      promise.then((handleMessagesTapLink) => {
        let message;
        let messageChannel;
        let tmp;
        obj = { allowWithinModal: false, chatInputRef: obj.params.chatInputRef, handleTransitionToThread: obj.handleTransitionToThread, message, messageChannel, selectedChannelId: tmp.params.selectedChannelId, tapLinkData: nativeEvent };
        message = undefined;
        handleMessagesTapLink = handleMessagesTapLink.handleMessagesTapLink;
        tmp = obj;
        if (closure_1 != null) {
          message = tmp2.message;
        }
        messageChannel = undefined;
        if (closure_1 != null) {
          messageChannel = tmp2.messageChannel;
        }
        const result = handleMessagesTapLink(obj);
      });
    };
    obj.handleLongPressLink = function handleLongPressLink(nativeEvent) {
      if (!obj.isModalOrActionsheetObstructing()) {
        const contentHandlers = contentHandlers2.contentHandlers;
        contentHandlers.onLongPressLink(nativeEvent);
      }
    };
    obj.handleTapReaction = function handleTapReaction(nativeEvent) {
      let isBurst;
      let messageId;
      let reaction;
      obj = MessageDataSnowflakeUtils;
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      ({ reaction, messageId, isBurst } = nativeSyntheticEventData);
      const obj2 = obj;
      if (!obj.isModalOrActionsheetObstructing()) {
        const messageData = obj2.getMessageData(messageId);
        if (null != messageData) {
          const messageChannel = messageData.messageChannel;
          let tmp7 = null;
          const handleAddOrRemoveReaction = messages_MessagesUtils.handleAddOrRemoveReaction;
          const tmpResult = messages_MessagesUtils;
          if (null != reaction) {
            const obj3 = { emoji: reaction.emoji };
            const merged = Object.assign(reaction);
            tmp7 = obj3;
          }
          const result = handleAddOrRemoveReaction(messageId, messageChannel, tmp7, isBurst, nativeEvent.nativeEvent.location);
        }
      }
    };
    obj.handleTapReactionOverflow = function handleTapReactionOverflow(nativeEvent) {
      let channelId;
      let messageId;
      let obj3;
      obj = MessageDataSnowflakeUtils;
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      ({ messageId, channelId } = nativeSyntheticEventData);
      if (!obj.isModalOrActionsheetObstructing()) {
        const obj2 = { messageId, channelId, location: obj3 };
        obj3 = { object: constants2.CHANNEL, objectType: constants3.REACTION_OVERFLOW };
        const tmpResult = reactions_ReactionUtils;
        tmpResult.handleViewReactions(obj2);
      }
    };
    obj.handleLongPressReaction = function handleLongPressReaction(nativeEvent) {
      let channelId;
      let emoji;
      let isBurst;
      let messageId;
      let obj3;
      obj = MessageDataSnowflakeUtils;
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      const reaction = nativeSyntheticEventData.reaction;
      ({ messageId, channelId, isBurst } = nativeSyntheticEventData);
      if (!obj.isModalOrActionsheetObstructing()) {
        const obj2 = { messageId, channelId, emoji, isSelectedBurst: isBurst, location: obj3 };
        emoji = null;
        const handleViewReactions = tmp(11804).handleViewReactions;
        reactions_ReactionUtils;
        if (null != reaction) {
          emoji = reaction.emoji;
        }
        obj3 = { object: constants2.CHANNEL, objectType: constants3.REACTION };
        handleViewReactions(obj2);
      }
    };
    obj.handleOpenSticker = function handleOpenSticker(nativeEvent) {
      obj = MessageDataSnowflakeUtils;
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      const sticker = nativeSyntheticEventData.sticker;
      const messageData = obj.getMessageData(nativeSyntheticEventData.messageId);
      const tmp4 = obj;
      if (null != messageData) {
        const obj2 = { renderableSticker: sticker, channel: messageData.messageChannel, chatInputRef: tmp4.params.chatInputRef };
        const tmpResult = showStickerDetailActionSheet;
        const result = tmpResult.showStickerDetailActionSheet(obj2);
      }
    };
    obj.handleTapAvatar = function handleTapAvatar(arg0) {
      const handleOpenProfile = obj.handleOpenProfile;
      items = [AnalyticsLocationDefault.AVATAR];
      handleOpenProfile(arg0, items);
    };
    obj.handleTapUsername = function handleTapUsername(nativeEvent) {
      obj = PlatformUtils;
      if (obj.isIOS()) {
        const handleOpenProfile2 = obj.handleOpenProfile;
        items = [AnalyticsLocationDefault.USERNAME];
        handleOpenProfile2(nativeEvent, items);
      } else {
        const tmpResult = MessageDataSnowflakeUtils;
        const nativeSyntheticEventData = tmpResult.getNativeSyntheticEventData(nativeEvent);
        const userId = nativeSyntheticEventData.userId;
        const messageData = obj.getMessageData(nativeSyntheticEventData.messageId);
        if (null != messageData) {
          const message = messageData.message;
          const tmp13 = importDefault;
          if (isCrosspostDefault(message)) {
            if (null != message.messageReference.guild_id) {
              const handleOpenProfile = obj3.handleOpenProfile;
              const items1 = [tmp13(7761).USERNAME];
              handleOpenProfile(nativeEvent, items1);
            }
          }
          if (null != userId) {
            const user = UserStore.getUser(userId);
            const messageChannel = messageData.messageChannel;
            const chatInputRef = obj3.getParams().chatInputRef;
            const isPrivateResult = messageChannel.isPrivate();
            const canResult = PermissionStore.can(constants8.SEND_MESSAGES, messageChannel);
            let tmp7 = undefined === user;
            const tmpResult3 = ThreadHooks;
            const isReadOnlyThread = tmpResult3.computeIsReadOnlyThread(messageChannel);
            if (!tmp7) {
              tmp7 = !isPrivateResult && !canResult;
            }
            if (!tmp7) {
              tmp7 = isReadOnlyThread;
            }
            if (!tmp7) {
              const current = chatInputRef.current;
              if (current != null) {
                const insertText = current.insertText;
                const tmpResult4 = autocompleter_AutocompleteUtils;
                insertText(tmpResult4.getMentionTextWithUser(messageChannel, user), null, true);
              }
            }
          }
        }
      }
    };
    obj.handleLongPressUsername = function handleLongPressUsername(arg0) {
      const handleOpenProfile = obj.handleOpenProfile;
      items = [AnalyticsLocationDefault.USERNAME];
      handleOpenProfile(arg0, items);
    };
    obj.handleOpenProfile = function handleOpenProfile(nativeEvent, sourceAnalyticsLocations) {
      let messageId;
      let userId;
      obj = MessageDataSnowflakeUtils;
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      ({ messageId, userId } = nativeSyntheticEventData);
      const messageData = obj.getMessageData(messageId);
      if (null != messageData) {
        const message = messageData.message;
        let user;
        const messageChannel = messageData.messageChannel;
        if (null != userId) {
          user = UserStore.getUser(userId);
        }
        let tmp7 = user;
        if (null != messageId) {
          const tmpResult = PublicGuildsUtils;
          if (tmpResult.isPublicSystemMessage(message)) {
            const obj5 = ActionSheetActionCreatorsDefault;
            obj5.openLazy(asyncRequire(12545, dependencyMap.paths), "PublicGuildAnnouncementProfile");
          } else {
            let user1 = user;
            if (null == user) {
              user1 = UserStore.getUser(message.author.id);
            }
            if (isCrosspostDefault(message)) {
              const guild_id = message.messageReference.guild_id;
              if (null != guild_id) {
                const openLazy2 = ActionSheetActionCreatorsDefault.openLazy;
                const _HermesInternal2 = HermesInternal;
                ActionSheetActionCreatorsDefault;
                const obj2 = { guildId: guild_id };
                const tmp22 = asyncRequire(9460, dependencyMap.paths);
                openLazy2(tmp22, "GuildProfileActionSheet:" + guild_id, obj2);
              }
            }
            tmp7 = user1;
            if (message.type === closure_53.THREAD_STARTER_MESSAGE) {
              tmp7 = user1;
              if (null != message.messageReference) {
                const messageByReference = ReferencedMessageStore.getMessageByReference(message.messageReference);
                tmp7 = user1;
                if (null != messageByReference) {
                  tmp7 = user1;
                  if (null != messageByReference.message) {
                    tmp7 = user1;
                    if (isCrosspostDefault(messageByReference.message)) {
                      tmp7 = user1;
                      if (null != messageByReference.message.messageReference) {
                        tmp7 = user1;
                        if (null != messageByReference.message.messageReference.guild_id) {
                          const guild_id2 = messageByReference.message.messageReference.guild_id;
                          const openLazy = ActionSheetActionCreatorsDefault.openLazy;
                          const _HermesInternal = HermesInternal;
                          ActionSheetActionCreatorsDefault;
                          const obj3 = { guildId: guild_id2 };
                          const tmp18 = asyncRequire(9460, dependencyMap.paths);
                          openLazy(tmp18, "GuildProfileActionSheet:" + guild_id2, obj3);
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
        if (null != tmp7) {
          const obj4 = { userId: tmp7.id, channelId: messageChannel.id, messageId, sourceAnalyticsLocations };
          showUserProfileActionSheetDefault(obj4);
        }
      }
    };
    obj.handleTapThreadEmbed = function handleTapThreadEmbed(nativeEvent) {
      obj = MessageDataSnowflakeUtils;
      const messageId = obj.getNativeSyntheticEventData(nativeEvent).messageId;
      const messageData = obj.getMessageData(messageId);
      if (null != messageData) {
        const messageChannel = messageData.messageChannel;
        const guildId = messageChannel.getGuildId();
        const tmp4 = null != messageId && null != guildId;
        if (tmp4) {
          const current = obj2.getParams().chatInputRef.current;
          if (current != null) {
            current.blur();
          }
          const handleTransitionToThread = obj2.handleTransitionToThread;
          const obj3 = SnowflakeUtilsDefault;
          const result = handleTransitionToThread(guildId, obj3.castMessageIdAsChannelId(messageId), constants12.EMBED);
        }
      }
    };
    obj.handleTapReply = function handleTapReply(nativeEvent) {
      let message;
      let messageChannel;
      const messageData = obj.getMessageData(nativeEvent.nativeEvent.originId);
      if (null != messageData) {
        ({ messageChannel, message } = messageData);
        let guildId = messageChannel.getGuildId();
        if (guildId == null) {
          guildId = closure_50;
        }
        const messageReference = message.messageReference;
        let message_id;
        if (messageReference != null) {
          message_id = messageReference.message_id;
        }
        if (null != message_id) {
          const messageByReference = ReferencedMessageStore.getMessageByReference(message.messageReference);
          trackRepliedMessageClickedDefault(message, messageByReference, messageChannel);
          const result = obj.handleTransitionToMessage(guildId, messageChannel.id, message_id);
        }
      }
    };
    obj.handleTapSummary = function handleTapSummary(nativeEvent) {
      let channelId;
      let summaryId;
      obj = MessageDataSnowflakeUtils;
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      ({ channelId, summaryId } = nativeSyntheticEventData);
      const tmp2 = dependencyMap;
      if (null != obj.getMessageData(nativeSyntheticEventData.messageId)) {
        const findSummaryResult = SummaryStore.findSummary(channelId, summaryId);
        if (null != findSummaryResult) {
          const obj3 = { summary: findSummaryResult };
          const obj2 = ActionSheetActionCreatorsDefault;
          obj2.openLazy(asyncRequire(12548, tmp2.paths), "SummaryActionSheet", obj3);
        }
      }
    };
    obj.handleTapConversationHeader = function handleTapConversationHeader(nativeEvent) {
      let channelId;
      let conversationId;
      obj = MessageDataSnowflakeUtils;
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      ({ channelId, conversationId } = nativeSyntheticEventData);
      if (null != obj.getMessageData(nativeSyntheticEventData.messageId)) {
        const conversation = ConversationStore.getConversation(SelectedConversationStore.getSelectedConversationId(channelId));
        let id;
        if (conversation != null) {
          id = conversation.id;
        }
        if (id === conversationId) {
          const ConversationsAnalytics = tmp(12320).ConversationsAnalytics;
          const obj2 = { channelId, conversationId, isFocusMode: false };
          const result = ConversationsAnalytics.trackTopicsUnitClicked(obj2);
          const obj3 = { channelId, guildId: conversation.guildId, focusSelectedConversation: true };
          const tmpResult = ConversationNavigator;
          const result1 = tmpResult.openConversationNavigator(obj3);
        }
      }
    };
    obj.handleTapSummaryJump = function handleTapSummaryJump(nativeEvent) {
      let channelId;
      let message;
      let messageChannel;
      let summaryId;
      obj = MessageDataSnowflakeUtils;
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      ({ channelId, summaryId } = nativeSyntheticEventData);
      const messageData = obj.getMessageData(nativeSyntheticEventData.messageId);
      const obj2 = obj;
      if (null != messageData) {
        ({ messageChannel, message } = messageData);
        let guildId = messageChannel.getGuildId();
        if (guildId == null) {
          guildId = closure_50;
        }
        const result = obj2.handleTransitionToMessage(guildId, messageChannel.id, message.id);
        const obj3 = SummaryActionCreatorsDefault;
        obj3.setSelectedSummary(channelId, summaryId);
      }
    };
    obj.handleLongPressMessage = function handleLongPressMessage(nativeEvent) {
      let componentMediaIndex;
      let mediaIndex;
      let mediaType;
      let message;
      let messageChannel;
      let messageId;
      let obj4;
      obj = MessageDataSnowflakeUtils;
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      ({ messageId, mediaIndex, mediaType, componentMediaIndex } = nativeSyntheticEventData);
      const componentId = nativeSyntheticEventData.componentId;
      const messageData = obj.getMessageData(messageId);
      if (null != messageData) {
        ({ messageChannel, message } = messageData);
        if (!obj.isModalOrActionsheetObstructing()) {
          const user = UserStore.getUser(message.author.id);
          if (null != user) {
            if (null == UploadStore.getUploaderFileForMessageId(messageId)) {
              const getLongPressSelectedMedia = messages_MessagesUtils.getLongPressSelectedMedia;
              const tmpResult = messages_MessagesUtils;
              const tmpResult3 = InteractionComponentTypes;
              const longPressSelectedMedia = getLongPressSelectedMedia(message, mediaIndex, mediaType, tmpResult3.asComponentId(componentId), componentMediaIndex);
              const obj3 = { analyticsLocation: obj4, canAddNewReactions: canAddNewReactionsDefault(messageChannel), channel: messageChannel, chatInputRef: obj.params.chatInputRef, message, selectedMedia: longPressSelectedMedia, user };
              obj4 = { section: constants6.CHANNEL, object: constants2.MESSAGE };
              const showLongPressMessageActionSheet = showLongPressMessageActionSheet2.showLongPressMessageActionSheet;
              showLongPressMessageActionSheet2;
              const result = showLongPressMessageActionSheet(obj3);
            }
          }
        }
      }
    };
    obj.handleInitiateReply = function handleInitiateReply(nativeEvent) {
      let message;
      let messageChannel;
      let str;
      const chatInputRef = obj.params.chatInputRef;
      obj = MessageDataSnowflakeUtils;
      const messageData = obj.getMessageData(obj.getNativeSyntheticEventData(nativeEvent).messageId);
      if (null != messageData) {
        ({ messageChannel, message } = messageData);
        if (nativeEvent.nativeEvent.triggerHaptic) {
          const tmpResult = HapticUtils;
          const result = tmpResult.triggerHapticFeedback(haptics_HapticFeedbackTypesDefault.IMPACT_LIGHT);
        }
        const obj2 = { message, channel: messageChannel, chatInputRef, actionSource: str, invertible: true };
        str = nativeEvent.nativeEvent.location;
        const tmp7 = replyToMessageDefault;
        if (str == null) {
          str = "message_swipe";
        }
        tmp7(obj2);
      }
    };
    obj.handleInitiateThread = function handleInitiateThread(nativeEvent) {
      let message;
      let messageChannel;
      obj = MessageDataSnowflakeUtils;
      const messageData = obj.getMessageData(obj.getNativeSyntheticEventData(nativeEvent).messageId);
      if (null != messageData) {
        ({ messageChannel, message } = messageData);
        const tmpResult = HapticUtils;
        const result = tmpResult.triggerHapticFeedback(haptics_HapticFeedbackTypesDefault.IMPACT_LIGHT);
        const tmp7 = importDefault;
        if (message.hasFlag(constants7.HAS_THREAD)) {
          const transitionToGuild = router_utils.transitionToGuild;
          const guild_id = messageChannel.guild_id;
          router_utils;
          const tmp7Result = tmp7(11);
          transitionToGuild(guild_id, tmp7Result.castMessageIdAsChannelId(message.id));
        } else {
          const tmpResult4 = LongPressMessageActionSheetUtils;
          tmpResult4.handleCreateThread(messageChannel, message, "Message Shortcut");
        }
      }
    };
    obj.handleInitiateEdit = function handleInitiateEdit(nativeEvent) {
      let message;
      let messageChannel;
      const chatInputRef = obj.params.chatInputRef;
      obj = MessageDataSnowflakeUtils;
      const messageData = obj.getMessageData(obj.getNativeSyntheticEventData(nativeEvent).messageId);
      if (null != messageData) {
        ({ messageChannel, message } = messageData);
        const currentUser = UserStore.getCurrentUser();
        let id;
        const tmp7 = canEditMessageDefault;
        if (currentUser != null) {
          id = currentUser.id;
        }
        if (tmp7(message, id)) {
          const tmpResult = LongPressMessageActionSheetUtils;
          tmpResult.handleEdit(message, messageChannel, chatInputRef, "message_swipe", true);
        }
      }
    };
    obj.handleTapMessage = function handleTapMessage(nativeEvent) {
      let embedChannel;
      let flaggedMessageId;
      let message;
      let messageChannel;
      let obj5;
      obj = MessageDataSnowflakeUtils;
      const messageData = obj.getMessageData(obj.getNativeSyntheticEventData(nativeEvent).messageId);
      const tmp3 = obj;
      if (null != messageData) {
        ({ messageChannel, message } = messageData);
        const guildId = messageChannel.getGuildId();
        if (null != message) {
          if (null != guildId) {
            const type = message.type;
            if (closure_53.GUILD_BOOST !== type) {
              if (closure_53.GUILD_BOOST_TIER_1 !== type) {
                if (closure_53.GUILD_BOOST_TIER_2 !== type) {
                  if (closure_53.GUILD_BOOST_TIER_3 !== type) {
                    if (closure_53.AUTO_MODERATION_ACTION === type) {
                      const tmpResult = AutomodMessageUtils;
                      if (tmpResult.isAutomodMessageRecord(message)) {
                        const tmpResult2 = AutomodMessageUtils;
                        const result = tmpResult2.extractAutomodMessageFields(message);
                        ({ embedChannel, flaggedMessageId } = result);
                        const tmp6 = null != flaggedMessageId && null != embedChannel;
                        if (tmp6) {
                          let id;
                          const handleTransitionToMessage = tmp3.handleTransitionToMessage;
                          if (embedChannel != null) {
                            id = embedChannel.id;
                          }
                          const result1 = handleTransitionToMessage(guildId, id, flaggedMessageId);
                        }
                      }
                    }
                  }
                }
              }
            }
            const obj3 = BoostingActionCreatorsAll;
            obj3.openApplyBoostModal(guildId);
            const obj2 = { location: obj5 };
            obj5 = { section: constants6.CHANNEL_TEXT_AREA, object: constants2.BOOST_ANNOUNCEMENT_UPSELL };
            const obj4 = AppAnalyticsUtilsDefault;
            obj4.trackWithMetadata(closure_41.PREMIUM_GUILD_PROMOTION_OPENED, obj2);
          }
        }
      }
    };
    obj.handleDoubleTapMessage = function handleDoubleTapMessage(nativeEvent) {
      let message;
      let messageChannel;
      obj = MessageDataSnowflakeUtils;
      const messageData = obj.getMessageData(obj.getNativeSyntheticEventData(nativeEvent).messageId);
      if (null != messageData) {
        ({ messageChannel, message } = messageData);
        const tmpResult = DoubleTapToReactUtils;
        const result = tmpResult.handleAddDefaultDoubleTapReaction(message, messageChannel);
      }
    };
    obj.handleTapSeparator = function handleTapSeparator(nativeEvent) {
      nativeEvent = nativeEvent.nativeEvent;
      if (!obj.isModalOrActionsheetObstructing()) {
        const type = nativeEvent.type;
        if (SeparatorAction.LOAD_MORE_BEFORE === type) {
          const params2 = obj.params;
          const moreBefore = params2.loadMoreBefore();
        } else if (SeparatorAction.LOAD_MORE_AFTER === type) {
          const params = obj.params;
          const moreAfter = params.loadMoreAfter();
        } else if (SeparatorAction.TOGGLE_BLOCKED_MESSAGES === type) {
          if (null != nativeEvent.context) {
            obj.handleReveal(nativeEvent.context);
          }
        }
      }
    };
    obj.handleTapCancelUploadItem = function handleTapCancelUploadItem(nativeEvent) {
      const uploaderId = nativeEvent.nativeEvent.uploaderId;
      const uploads = obj.params.uploads;
      if (null != uploads) {
        const found = uploads.find((id) => id.id === uploaderId);
        if (null != found) {
          obj = HapticUtils;
          const result = obj.triggerHapticFeedback(haptics_HapticFeedbackTypesDefault.IMPACT_LIGHT);
          const obj2 = UploadActionCreatorsDefault;
          obj2.cancelUploadItem(found, tmp);
        }
      }
    };
    obj.handleTapSpotifyResource = function handleTapSpotifyResource(message) {
      const author = message.author;
      if (null != author) {
        if (null != author.id) {
          const findActivityResult = PresenceStore.findActivity(author.id, (type) => type.type === obj(closure_1_3[93]).ActivityTypes.LISTENING);
          obj = obj(dependencyMap[94]);
          obj.openTrack(findActivityResult);
        }
      }
    };
    obj.handleTapActivityResource = function handleTapActivityResource(message) {
      let author;
      let deeplink_uri;
      let guild_id;
      let guild_id1;
      let id;
      let id2;
      let items1;
      let items2;
      let items3;
      let tmp31Result9;
      ({ author, application } = message);
      if (null != author) {
        if (null != message.activity) {
          if (null != application) {
            if (null != author.id) {
              const channel_id = message.channel_id;
              channel = ChannelStore.getChannel(channel_id);
              ({ id, deeplink_uri } = application);
              applicationActivity = PresenceStore.getApplicationActivity(author.id, id);
              if (null != applicationActivity) {
                const session_id = applicationActivity.session_id;
                if (null != session_id) {
                  let ANDROID;
                  const obj9 = obj(dependencyMap[65]);
                  if (obj9.isIOS()) {
                    ANDROID = tmp31(tmp32[95]).ActivityGamePlatforms.IOS;
                  } else {
                    const tmp31Result = obj(dependencyMap[65]);
                    if (tmp31Result.isAndroid()) {
                      ANDROID = tmp31(tmp32[95]).ActivityGamePlatforms.ANDROID;
                    }
                  }
                  let hasFlagResult = null != applicationActivity.flags;
                  if (hasFlagResult) {
                    const tmp31Result7 = obj(dependencyMap[96]);
                    hasFlagResult = tmp31Result7.hasFlag(applicationActivity.flags, constants2.EMBEDDED);
                  }
                  let flag = null != ANDROID;
                  if (flag) {
                    const supported_platforms = applicationActivity.supported_platforms;
                    let hasItem;
                    if (supported_platforms != null) {
                      hasItem = supported_platforms.includes(ANDROID);
                    }
                    flag = hasItem;
                  }
                  if (flag == null) {
                    flag = false;
                  }
                  let application1 = application.getApplication(id);
                  if (application1 == null) {
                    application1 = null;
                  }
                  if (null != application1) {
                    const tmp31Result8 = obj(dependencyMap[97]);
                    obj = { presenceActivity: applicationActivity, currentUserPresenceActivity: getCurrentUserPresenceActivityDefault(LocalActivityStore, closure_1_35, id), currentUserId: AuthenticationStore.getId(), message, application: application1, isEmbeddedApplication: hasFlagResult, isFrameApplication: tmp31Result9.isFrameApp(application1), isGameLaunchable: flag };
                    const getCanJoin = tmp31Result8.getCanJoin;
                    tmp31Result9 = obj(dependencyMap[99]);
                    const canJoin1 = getCanJoin(obj);
                    const remoteJoinPlatform = canJoin1.remoteJoinPlatform;
                    let tmp9;
                    const canJoin = canJoin1.canJoin;
                    if (null != remoteJoinPlatform) {
                      const party = applicationActivity.party;
                      let id1;
                      if (party != null) {
                        id1 = party.id;
                      }
                      tmp9 = id1;
                    }
                    if (!canJoin) {
                      const tmp31Result10 = obj(dependencyMap[100]);
                      if (tmp31Result10.getSupportsRemoteJoin(applicationActivity)) {
                        const tmp31Result11 = obj(dependencyMap[101]);
                        if (tmp31Result11.getShouldShowAppAuthPrompt(application1)) {
                          const startAuthorizationNoHook = obj(dependencyMap[102]).startAuthorizationNoHook;
                          items = [];
                          obj(dependencyMap[102]);
                          items[0] = AnalyticsLocationDefault.INVITE_EMBED;
                          const result = startAuthorizationNoHook(application1, items);
                        }
                      }
                    }
                    const obj2 = { userId: author.id, sessionId: session_id, applicationId: id, channelId: channel_id, messageId: message.id, activity: applicationActivity, remotePartyId: tmp9, embedded: hasFlagResult, source: constants4.MESSAGE_EMBED, analyticsLocations: items1 };
                    const join = GamesActionCreatorsDefault.join;
                    items1 = [];
                    GamesActionCreatorsDefault;
                    items1[0] = AnalyticsLocationDefault.INVITE_EMBED;
                    const joined = join(obj2);
                    const obj3 = { type: constants3.JOIN, source: constants4.MESSAGE_EMBED, userId: message.author.id, guildId: guild_id, channelId: channel_id, applicationId: id, partyId: id2, messageId: message.id, analyticsLocations: items2, remoteJoinPlatform };
                    guild_id = undefined;
                    const tmp34Result2 = trackApplicationOpenDefault;
                    if (channel != null) {
                      guild_id = channel.guild_id;
                    }
                    const party2 = applicationActivity.party;
                    id2 = undefined;
                    if (party2 != null) {
                      id2 = party2.id;
                    }
                    items2 = [AnalyticsLocationDefault.INVITE_EMBED];
                    tmp34Result2(obj3);
                  }
                }
              } else if (null != deeplink_uri) {
                const obj7 = LinkingDefault;
                obj7.openURL(deeplink_uri, constants9.EXTERNAL);
                const obj4 = { type: constants3.PLAY, source: constants4.MESSAGE_EMBED, userId: message.author.id, guildId: guild_id1, channelId: channel_id, applicationId: application.id, messageId: message.id, analyticsLocations: items3 };
                guild_id1 = undefined;
                const tmp24 = importDefault;
                const tmp25 = dependencyMap;
                const tmp28 = trackApplicationOpenDefault;
                if (channel != null) {
                  guild_id1 = channel.guild_id;
                }
                items3 = [tmp24(tmp25[38]).INVITE_EMBED];
                tmp28(obj4);
              }
            }
          }
        }
      }
    };
    obj.handleTapStreamRequest = function handleTapStreamRequest(message) {
      obj = obj(dependencyMap[106]);
      if (_slicedToArray(obj.canFulfillStreamRequest(message, true), 1)[0]) {
        channel = ChannelStore.getChannel(message.channel_id);
        if (null != channel) {
          const tmpResult = obj(dependencyMap[107]);
          const oSRequirement = tmpResult.getOSRequirement();
          const obj2 = { channel, hasPermission: true, isActive: false, osRequirement: oSRequirement };
          const tmpResult2 = obj(dependencyMap[107]);
          tmpResult2.getStreamPressHandler(obj2)();
        }
      }
    };
    obj.handleTapActivityInviteToJoin = function handleTapActivityInviteToJoin(message) {
      let author;
      ({ author, application } = message);
      if (null != author) {
        if (null != application) {
          if (null != author.id) {
            applicationActivity = applicationActivity.getApplicationActivity(application.id, true);
            if (null != applicationActivity) {
              const obj2 = { channelId: message.channel_id, type: constants.JOIN, activity: applicationActivity, location: constants4.MESSAGE_EMBED };
              obj = ActivitiesActionCreatorsDefault;
              obj.sendActivityInvite(obj2);
            }
          }
        }
      }
    };
    obj.handleTapGuildEventInvite = function handleTapGuildEventInvite(arg0) {
      let guildEventId;
      let isMember;
      let primary;
      let recurrenceId;
      let secondary;
      ({ invite, primary, guildEventId, recurrenceId } = arg0);
      ({ isMember, secondary } = arg0);
      if (null != invite) {
        const guild_scheduled_event = invite.guild_scheduled_event;
        let id;
        if (guild_scheduled_event != null) {
          id = guild_scheduled_event.id;
        }
        guildEventId = id;
      }
      guildScheduledEvent = guildScheduledEvent.getGuildScheduledEvent(guildEventId);
      if (null != guildScheduledEvent) {
        if (null != guildEventId) {
          if (!isMember) {
            if (null != invite) {
              handleAcceptEventInstantInviteDefault(invite);
              return { action: "accept" };
            }
          }
          if (secondary) {
            let inviteKeyFromExtraData = null;
            if (null != invite) {
              const obj2 = { baseCode: invite.code, guildScheduledEventId: guildEventId };
              const obj4 = obj(dependencyMap[109]);
              inviteKeyFromExtraData = obj4.generateInviteKeyFromExtraData(obj2);
            }
            let tmp20;
            const openShareEvent = obj(dependencyMap[110]).openShareEvent;
            obj(dependencyMap[110]);
            const tmp18 = dependencyMap;
            if (null != inviteKeyFromExtraData) {
              tmp20 = require("getInviteURL")(inviteKeyFromExtraData);
            }
            openShareEvent(guildScheduledEvent, tmp20);
            return { action: "share" };
          } else {
            let obj5;
            if (primary) {
              if (closure_1_16(guildScheduledEvent)) {
                const obj3 = obj(dependencyMap[110]);
                const result = obj3.transitionToEventDetailsFromInvite(guildScheduledEvent, recurrenceId);
                obj5 = { action: "transition" };
              }
              return obj5;
            }
            obj = obj(dependencyMap[110]);
            if (primary) {
              const result1 = obj.handleGuildScheduledEventRsvp(guildScheduledEvent.id, recurrenceId, guildScheduledEvent.guild_id);
              obj5 = { action: "rsvp" };
            } else {
              const result2 = obj.transitionToEventDetailsFromInvite(guildScheduledEvent, recurrenceId);
              obj5 = { action: "transition" };
            }
          }
        }
      }
      return { action: "noop" };
    };
    obj._questsEmbedOnPress = function _questsEmbedOnPress(code) {
      obj = obj(dependencyMap[112]);
      if (!obj.isMetaQuest()) {
        const tmpResult = obj(dependencyMap[113]);
        const result = tmpResult.findQuestOrReplacement(code, QuestStore.quests, QuestStore.excludedQuests);
        if (null != result) {
          const obj2 = { scrollToQuestId: result.id, fromContent: obj(dependencyMap[115]).QuestContent.QUEST_EMBED_MOBILE };
          const openQuestHome2 = obj(dependencyMap[114]).openQuestHome;
          obj(dependencyMap[114]);
          openQuestHome2(obj2);
        } else {
          const obj3 = { fromContent: obj(dependencyMap[115]).QuestContent.QUEST_EMBED_MOBILE };
          const openQuestHome = obj(dependencyMap[114]).openQuestHome;
          obj(dependencyMap[114]);
          openQuestHome(obj3);
        }
      }
    };
    obj._questsEmbedOnAccept = function _questsEmbedOnAccept(code) {
      obj = obj(dependencyMap[112]);
      if (obj.isMetaQuest()) {
        const tmpResult = obj(dependencyMap[114]);
        tmpResult.openDiscordQuestsFAQ();
      } else {
        const tmpResult6 = obj(dependencyMap[113]);
        const result = tmpResult6.findQuestOrReplacement(code, QuestStore.quests, QuestStore.excludedQuests);
        const tmp4 = QuestStore;
        if (null != result) {
          if (null == QuestStore.questEnrollmentBlockedUntil) {
            if (!tmp4.isQuestAccessSuspended) {
              const userStatus = result.userStatus;
              let enrolledAt;
              if (userStatus != null) {
                enrolledAt = userStatus.enrolledAt;
              }
              let tmp10 = null != enrolledAt;
              const _Date = Date;
              const self = this;
              const self2 = this;
              const expiresAt = result.config.expiresAt;
              const date = new Date();
              if (!tmp10) {
                tmp10 = expiresAt < date.toISOString();
              }
              if (!tmp10) {
                const obj2 = { questContent: obj(dependencyMap[115]).QuestContent.QUEST_EMBED_MOBILE, questContentCTA: obj(dependencyMap[117]).QuestContentCTA.ACCEPT_QUEST, sourceQuestContent: obj(dependencyMap[115]).QuestContent.QUEST_EMBED_MOBILE };
                const enrollInQuest = obj(dependencyMap[116]).enrollInQuest;
                const id = result.id;
                obj(dependencyMap[116]);
                enrollInQuest(id, obj2);
              }
              const obj3 = { scrollToQuestId: result.id, fromContent: obj(dependencyMap[115]).QuestContent.QUEST_EMBED_MOBILE };
              const openQuestHome2 = obj(dependencyMap[114]).openQuestHome;
              obj(dependencyMap[114]);
              openQuestHome2(obj3);
            }
          }
          const obj4 = { scrollToQuestId: result.id, fromContent: obj(dependencyMap[115]).QuestContent.QUEST_EMBED_MOBILE };
          const openQuestHome3 = obj(dependencyMap[114]).openQuestHome;
          obj(dependencyMap[114]);
          openQuestHome3(obj4);
        } else {
          const obj5 = { fromContent: obj(dependencyMap[115]).QuestContent.QUEST_EMBED_MOBILE };
          const openQuestHome = obj(dependencyMap[114]).openQuestHome;
          obj(dependencyMap[114]);
          openQuestHome(obj5);
        }
      }
    };
    obj.handleTapInviteEmbedAccept = function handleTapInviteEmbedAccept(nativeEvent) {
      let index;
      let items1;
      let primary;
      let secondary;
      obj = MessageDataSnowflakeUtils;
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      ({ index, primary, secondary } = nativeSyntheticEventData);
      const messageData = obj.getMessageData(nativeSyntheticEventData.messageId);
      if (null != messageData) {
        let codedLinks;
        const message2 = messageData.message;
        const current = obj2.getParams().chatInputRef.current;
        if (current != null) {
          current.dismissKeyboard();
        }
        if (message2.type === closure_53.THREAD_STARTER_MESSAGE) {
          if (null != message2.messageReference) {
            const message = ReferencedMessageStore.getMessageByReference(message2.messageReference).message;
            if (null != message) {
              codedLinks = message.codedLinks;
            }
          }
          let tmp8;
          if (codedLinks != null) {
            tmp8 = codedLinks[index];
          }
          if (null != tmp8) {
            if (tmp8.type === CodedLink.CodedLinkType.INVITE) {
              invite = InviteStore.getInvite(tmp8.code);
              if (null != invite) {
                if (invite.state !== constants4.RESOLVING) {
                  let str5;
                  const id = AuthenticationStore.getId();
                  let id1;
                  const isMember = GuildMemberStore.isMember;
                  const obj12 = GuildMemberStore;
                  if (invite != null) {
                    guild = invite.guild;
                    if (guild != null) {
                      id1 = guild.id;
                    }
                  }
                  const isMemberResult = isMember(id1, id);
                  let flag = false;
                  if (isMemberResult) {
                    flag = false;
                    if (null != invite.roles) {
                      flag = false;
                      if (invite.roles.length > 0) {
                        const guild2 = invite.guild;
                        let id2;
                        if (guild2 != null) {
                          id2 = guild2.id;
                        }
                        flag = false;
                        if (null != id2) {
                          const member = obj12.getMember(invite.guild.id, id);
                          let roles1;
                          const _Set = Set;
                          if (member != null) {
                            roles1 = member.roles;
                          }
                          if (roles1 == null) {
                            roles1 = [];
                          }
                          const self = this;
                          const self2 = this;
                          const _Set1 = new _Set(roles1);
                          const roles = invite.roles;
                          flag = roles.some((id) => !_Set1.has(id.id));
                        }
                      }
                    }
                  }
                  const tmpResult = InviteCodeUtils;
                  const inviteInstanceId = tmpResult.getInviteInstanceId(tmp8.code, message2.id);
                  const tmpResult5 = InviteTypeUtils;
                  if (tmpResult5.isGuildScheduledEventInviteEmbed(invite)) {
                    const obj3 = { invite, isMember: isMemberResult, primary, secondary };
                    str5 = obj2.handleTapGuildEventInvite(obj3).action;
                  } else {
                    if (isMemberResult) {
                      if (!flag) {
                        const result = obj2.handleTransitionToInviteChannel(invite);
                        str5 = "transition";
                      }
                    }
                    const result1 = obj2.handleAcceptInstantInvite(invite, inviteInstanceId);
                    str5 = "accept";
                  }
                  items = [AnalyticsLocationDefault.INVITE_EMBED];
                  const obj4 = { invite, action: str5, inviter_id: message2.author.id, invite_message_id: message2.id, invite_instance_id: inviteInstanceId };
                  const tmpResult6 = InstantInviteActionCreators;
                  const result2 = tmpResult6.trackInviteEmbedActioned(obj4, items);
                }
              }
            } else if (tmp8.type === CodedLink.CodedLinkType.TEMPLATE) {
              const obj6 = guild_templates_GuildTemplateActionCreatorsDefault;
              obj6.showModal(tmp8.code);
            } else if (tmp8.type === CodedLink.CodedLinkType.CHANNEL_LINK) {
              const obj7 = { guildId: null, channelId: null, message: message2 };
              [obj5.guildId, obj5.channelId] = tmp8.code.split("/");
              _slicedToArray(tmp8.code.split("/"), 2);
              const result3 = obj2.handleTapVoiceChannelPreview(obj7);
            } else {
              if (tmp8.type !== CodedLink.CodedLinkType.BUILD_OVERRIDE) {
                if (tmp8.type !== CodedLink.CodedLinkType.MANUAL_BUILD_OVERRIDE) {
                  if (tmp8.type === CodedLink.CodedLinkType.QUESTS_EMBED) {
                    obj._questsEmbedOnAccept(tmp8.code);
                  } else {
                    if (tmp8.type !== CodedLink.CodedLinkType.SOCIAL_LAYER_STOREFRONT) {
                      if (tmp8.type !== CodedLink.CodedLinkType.SOCIAL_LAYER_STOREFRONT_APP) {
                        if (tmp8.type === CodedLink.CodedLinkType.GAME_ORGANIZATION_INVITE) {
                          const result4 = obj2.handleOpenGameOrganizationJoinFlow(tmp8.code);
                        } else if (tmp8.type === CodedLink.CodedLinkType.USER_PROFILE) {
                          openUserProfileFromCodedLinkDefault(tmp8.code, message2);
                        }
                      }
                    }
                    const str = tmp8.code;
                    const first = _slicedToArray(str.split("-"), 1)[0];
                    const obj8 = { skuId: first, analyticsLocations: items1 };
                    const openSocialLayerStorefrontProductDetailsModal = SocialLayerStorefrontNativeActionCreators.openSocialLayerStorefrontProductDetailsModal;
                    items1 = [];
                    SocialLayerStorefrontNativeActionCreators;
                    items1[0] = AnalyticsLocationDefault.GIFT_CODE_EMBED;
                    const result5 = openSocialLayerStorefrontProductDetailsModal(obj8);
                  }
                }
              }
              const tmpResult8 = build_overrides_BuildOverrideUtils;
              tmpResult8.toggleOverride(tmp8.code);
            }
          }
        }
        if (message2.messageSnapshots.length > 0) {
          codedLinks = message2.messageSnapshots[0].message.codedLinks;
        } else {
          codedLinks = message2.codedLinks;
        }
      }
    };
    obj.handleOpenGameOrganizationJoinFlow = function handleOpenGameOrganizationJoinFlow(code) {
      let items1;
      invite = invite.getInvite(code);
      let state;
      if (invite != null) {
        state = invite.state;
      }
      const tmp3 = state !== constants10.RESOLVED || invite.isJoinFlowPending(code);
      if (!tmp3) {
        if (invite.accepted) {
          const tmp4Result = canGoToGameOrganizationGuildDefault;
          const id = AuthenticationStore.getId();
          if (tmp4Result(invite, id, null != guild.getGuild(invite.guildId))) {
            const obj4 = invite(dependencyMap[125]);
            obj4.transitionToGuild(invite.guildId);
          }
        } else {
          items = [];
          const tmp4Result3 = trackGameOrganizationInviteJoinClickedDefault;
          items[0] = AnalyticsLocationDefault.GAME_ORGANIZATION_INVITE_EMBED;
          tmp4Result3(invite, items);
          const obj2 = invite(dependencyMap[127]);
          const tmp8 = invite;
          if ("linked" !== obj2.getGameOrganizationAccountLinkStatus(invite.application.id)) {
            const openLazy = ActionSheetActionCreatorsDefault.openLazy;
            const obj3 = { code, analyticsLocations: items1 };
            ActionSheetActionCreatorsDefault;
            items1 = [];
            const tmp11 = tmp8(dependencyMap[41])(dependencyMap[129], dependencyMap.paths);
            items1[0] = AnalyticsLocationDefault.GAME_ORGANIZATION_INVITE_EMBED;
            openLazy(tmp11, closure_1_59, obj3);
          } else {
            openGameOrganizationJoinModalDefault(code);
          }
        }
      }
    };
    obj.handleTapInviteEmbed = function handleTapInviteEmbed(nativeEvent) {
      let action;
      let index;
      let primary;
      let secondary;
      let skuId;
      let skuId2;
      let tmp28;
      let tmp29;
      let wishlist;
      obj = MessageDataSnowflakeUtils;
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      ({ primary, secondary, action } = nativeSyntheticEventData);
      ({ index, skuId } = nativeSyntheticEventData);
      const messageData = obj.getMessageData(nativeSyntheticEventData.messageId);
      const tmp2 = dependencyMap;
      if (null != messageData) {
        let codedLinks;
        const message2 = messageData.message;
        const current = obj2.getParams().chatInputRef.current;
        if (current != null) {
          current.dismissKeyboard();
        }
        if (message2.type === closure_53.THREAD_STARTER_MESSAGE) {
          if (null != message2.messageReference) {
            const message = ReferencedMessageStore.getMessageByReference(message2.messageReference).message;
            if (null != message) {
              codedLinks = message.codedLinks;
            }
          }
          let tmp8;
          if (codedLinks != null) {
            tmp8 = codedLinks[index];
          }
          if (null != tmp8) {
            const id = AuthenticationStore.getId();
            if (tmp8.type !== CodedLink.CodedLinkType.INVITE) {
              if (tmp8.type !== CodedLink.CodedLinkType.EMBEDDED_ACTIVITY_INVITE) {
                if (tmp8.type === CodedLink.CodedLinkType.CONJURE_PROJECT) {
                  let str6 = "preview";
                  if ("preview" !== action) {
                    str6 = "description";
                    if ("description" !== action) {
                      str6 = "copy";
                      if (true !== primary) {
                        str6 = null;
                        if (true === secondary) {
                          str6 = "make_your_own";
                        }
                      }
                    }
                  }
                  if (null != str6) {
                    const code = tmp8.code;
                    const tmp69 = handleTapConjureProjectEmbedDefault;
                    const tmpResult = conjureProjectLink;
                    const result = tmpResult.conjureProjectLinkTicket(tmp8.url);
                    channel = ChannelStore.getChannel(message2.channel_id);
                    let guild_id;
                    if (channel != null) {
                      guild_id = channel.guild_id;
                    }
                    if (guild_id == null) {
                      guild_id = null;
                    }
                    const obj3 = { guildId: guild_id, channelId: message2.channel_id };
                    tmp69(code, result, obj3, message2.id, str6);
                  }
                } else if (tmp8.type === CodedLink.CodedLinkType.TEMPLATE) {
                  const obj14 = guild_templates_GuildTemplateActionCreatorsDefault;
                  obj14.showModal(tmp8.code);
                } else {
                  if (tmp8.type !== CodedLink.CodedLinkType.BUILD_OVERRIDE) {
                    if (tmp8.type !== CodedLink.CodedLinkType.MANUAL_BUILD_OVERRIDE) {
                      if (tmp8.type === CodedLink.CodedLinkType.EXPERIMENT) {
                        const tmpResult12 = ExperimentEmbedUtils;
                        const experimentFromEmbedURL = tmpResult12.getExperimentFromEmbedURL(tmp8.code);
                        if (null != experimentFromEmbedURL) {
                          const tmpResult13 = ExperimentEmbedUtils;
                          const experimentTreatmentFromEmbedURL = tmpResult13.getExperimentTreatmentFromEmbedURL(tmp8.code);
                          const tmpResult14 = ExperimentEmbedPlatformUtils;
                          const result1 = tmpResult14.handleCodedLinkExperimentEmbedTap(experimentFromEmbedURL, experimentTreatmentFromEmbedURL);
                        }
                      } else if (tmp8.type === CodedLink.CodedLinkType.EVENT) {
                        const str4 = tmp8.code;
                        const tmp27 = _slicedToArray(str4.split("-"), 3);
                        const obj4 = { invite: null, isMember: GuildMemberStore.isMember(tmp27[0], id), primary, secondary, guildEventId: tmp28, recurrenceId: tmp29 };
                        tmp28 = tmp27[1];
                        tmp29 = tmp27[2];
                        const result2 = obj2.handleTapGuildEventInvite(obj4);
                      } else if (tmp8.type === CodedLink.CodedLinkType.CHANNEL_LINK) {
                        const obj5 = { guildId: null, channelId: null, message: message2 };
                        [obj8.guildId, obj8.channelId] = tmp8.code.split("/");
                        _slicedToArray(tmp8.code.split("/"), 2);
                        const result3 = obj2.handleTapVoiceChannelPreview(obj5);
                      } else if (tmp8.type === CodedLink.CodedLinkType.APP_DIRECTORY_PROFILE) {
                        application = ApplicationDirectoryApplicationsStore.getApplication(tmp8.code);
                        if (null != application) {
                          const obj6 = { applicationId: null, customInstallUrl: null, installParams: null, integrationTypesConfig: null, source: "app_directory_profile_embed" };
                          ({ id: obj7.applicationId, custom_install_url: obj7.customInstallUrl, install_params: obj7.installParams, integration_types_config: obj7.integrationTypesConfig } = application);
                          const tmpResult15 = ApplicationUtils;
                          tmpResult15.installApplication(obj6);
                        }
                      } else if (tmp8.type === CodedLink.CodedLinkType.QUESTS_EMBED) {
                        obj._questsEmbedOnPress(tmp8.code);
                      } else {
                        if (tmp8.type !== CodedLink.CodedLinkType.SOCIAL_LAYER_STOREFRONT) {
                          if (tmp8.type !== CodedLink.CodedLinkType.SOCIAL_LAYER_STOREFRONT_APP) {
                            if (tmp8.type === CodedLink.CodedLinkType.GAME_ORGANIZATION_INVITE) {
                              const result4 = obj2.handleOpenGameOrganizationJoinFlow(tmp8.code);
                            } else if (tmp8.type === CodedLink.CodedLinkType.APP_OAUTH2_LINK) {
                              const application1 = ApplicationStore.getApplication(tmp8.code);
                              if (null != application1) {
                                const obj9 = { application_id: application1.id };
                                const obj19 = AppAnalyticsUtilsDefault;
                                obj19.trackWithMetadata(closure_41.APP_OAUTH2_LINK_EMBED_CTA_CLICKED, obj9);
                                const obj10 = { applicationId: null, customInstallUrl: null, installParams: null, integrationTypesConfig: null, source: "app_oauth2_link_embed" };
                                ({ id: obj22.applicationId, customInstallUrl: obj22.customInstallUrl, installParams: obj22.installParams, integrationTypesConfig: obj22.integrationTypesConfig } = application1);
                                const tmpResult16 = ApplicationUtils;
                                tmpResult16.installApplication(obj10);
                              }
                            } else if (tmp8.type !== CodedLink.CodedLinkType.USER_PROFILE) {
                              const _Error = Error;
                              const _HermesInternal = HermesInternal;
                              throw Error("Unknown coded link type: " + tmp8.type);
                            } else {
                              openUserProfileFromCodedLinkDefault(tmp8.code, message2);
                            }
                          }
                        }
                        const tmpResult17 = socialLayerStorefrontEmbedTap2;
                        const socialLayerStorefrontEmbedTap = tmpResult17.getSocialLayerStorefrontEmbedTap(tmp8.code, secondary, skuId);
                        if (null != socialLayerStorefrontEmbedTap) {
                          ({ skuId: skuId2, wishlist } = socialLayerStorefrontEmbedTap);
                          const tmpResult18 = SocialLayerStorefrontNativeActionCreators;
                          if (wishlist) {
                            const result5 = tmpResult18.toggleSocialLayerStorefrontWishlist(skuId2);
                          } else {
                            const openSocialLayerStorefrontProductDetailsModal = tmpResult18.openSocialLayerStorefrontProductDetailsModal;
                            const obj11 = { skuId: skuId2, analyticsLocations: items };
                            items = [AnalyticsLocationDefault.GIFT_CODE_EMBED];
                            const result6 = openSocialLayerStorefrontProductDetailsModal(obj11);
                          }
                        }
                      }
                    }
                  }
                  const tmpResult19 = build_overrides_BuildOverrideUtils;
                  tmpResult19.toggleOverride(tmp8.code);
                }
              }
            }
            invite = InviteStore.getInvite(tmp8.code);
            let id1;
            const isMember = GuildMemberStore.isMember;
            if (invite != null) {
              guild = invite.guild;
              if (guild != null) {
                id1 = guild.id;
              }
            }
            const isMemberResult = isMember(id1, id);
            if (null != invite) {
              if (invite.state !== constants4.RESOLVING) {
                let str7;
                const tmpResult20 = InviteTypeUtils;
                if (tmpResult20.isGuildScheduledEventInviteEmbed(invite)) {
                  const obj12 = { invite, isMember: isMemberResult, primary, secondary };
                  str7 = obj2.handleTapGuildEventInvite(obj12).action;
                } else {
                  const guild2 = invite.guild;
                  let id2;
                  if (guild2 != null) {
                    id2 = guild2.id;
                  }
                  if (null != id2) {
                    const openLazy = ActionSheetActionCreatorsDefault.openLazy;
                    const _HermesInternal2 = HermesInternal;
                    ActionSheetActionCreatorsDefault;
                    const obj13 = { guildId: invite.guild.id, context: useGuildProfileCTA.GuildProfileCTAContext.INVITE, inviteKey: tmp8.code };
                    const tmp54 = asyncRequire(9460, tmp2.paths);
                    const combined = "GuildProfileActionSheet:" + invite.guild.id;
                    openLazy(tmp54, combined, obj13);
                    str7 = "show profile";
                  } else if (isMemberResult) {
                    const result7 = obj2.handleTransitionToInviteChannel(invite);
                    str7 = "transition";
                  } else {
                    const handleAcceptInstantInvite = obj2.handleAcceptInstantInvite;
                    const tmpResult21 = InviteCodeUtils;
                    const result8 = handleAcceptInstantInvite(invite, tmpResult21.getInviteInstanceId(tmp8.code, message2.id));
                    str7 = "accept";
                  }
                }
                const items1 = [AnalyticsLocationDefault.INVITE_EMBED];
                let id3;
                const trackInviteServerClicked = InstantInviteActionCreators.trackInviteServerClicked;
                InstantInviteActionCreators;
                if (invite != null) {
                  const guild3 = invite.guild;
                  if (guild3 != null) {
                    id3 = guild3.id;
                  }
                }
                const result9 = trackInviteServerClicked(id3, str7, items1);
              }
            }
          }
        }
        if (message2.messageSnapshots.length > 0) {
          codedLinks = message2.messageSnapshots[0].message.codedLinks;
        } else {
          codedLinks = message2.codedLinks;
        }
      }
    };
    obj.handleTapVoiceChannelPreview = function handleTapVoiceChannelPreview(message) {
      let channelId;
      let guildId;
      ({ guildId, channelId } = message);
      message = message.message;
      const guildId1 = SelectedGuildStore.getGuildId();
      const channelId1 = SelectedChannelStore.getChannelId(guildId1);
      channel = ChannelStore.getChannel(channelId);
      if (null != channel) {
        obj = { author_id: message.author.id, link_guild_id: guildId, link_channel_id: channelId, link_channel_type: channel.type, guild_id: guildId1, channel_id: channelId1 };
        const obj8 = AnalyticsUtilsDefault;
        obj8.track(closure_41.CHANNEL_LINK_PREVIEW_JOINED, obj);
        const current = obj.getParams().chatInputRef.current;
        const tmp10 = importDefault;
        if (current != null) {
          current.dismissKeyboard();
        }
        const obj2 = AgeGateUtils;
        if (!obj2.shouldShowAgeGateForVoiceChannel(channelId)) {
          const tmp4Result = SpoilerChannelUtils;
          if (!tmp4Result.shouldShowSpoilerGateForChannelId(channelId)) {
            if (channel.isGuildStageVoice()) {
              const tmp4Result4 = StageChannelModalActionCreators;
              tmp4Result4.connectAndOpen(channel);
            } else {
              const tmp10Result = tmp10(6141);
              const voiceChannel = tmp10Result.selectVoiceChannel(channelId);
              const tmp4Result5 = PrivateChannelCallUtils;
              tmp4Result5.openChannelCallModal(channel);
            }
          }
        }
        const tmp4Result6 = router_utils;
        tmp4Result6.transitionTo(bans.CHANNEL(guildId, channelId));
      }
    };
    obj.handleTapJoinActivity = function handleTapJoinActivity(nativeEvent) {
      obj = MessageDataSnowflakeUtils;
      const messageData = obj.getMessageData(obj.getNativeSyntheticEventData(nativeEvent).messageId);
      if (null != messageData) {
        const message = messageData.message;
        const activity = message.activity;
        if (null != activity) {
          const type = activity.type;
          if (type === constants.LISTEN) {
            const result = obj2.handleTapSpotifyResource(message);
          } else if (type === constants.JOIN) {
            const result1 = obj2.handleTapActivityResource(message);
          } else if (type === constants.STREAM_REQUEST) {
            const result2 = obj2.handleTapStreamRequest(message);
          }
        }
      }
    };
    obj.handleTapJoinRichPresence = function handleTapJoinRichPresence(nativeEvent) {
      obj = MessageDataSnowflakeUtils;
      const messageData = obj.getMessageData(obj.getNativeSyntheticEventData(nativeEvent).messageId);
      if (null != messageData) {
        const message = messageData.message;
        const activity = message.activity;
        if (null != activity) {
          const type = activity.type;
          if (type === constants.LISTEN) {
            const result = obj2.handleTapSpotifyResource(message);
          } else if (type === constants.JOIN) {
            const result1 = obj2.handleTapActivityResource(message);
          } else if (type === constants.JOIN_REQUEST) {
            const result2 = obj2.handleTapActivityInviteToJoin(message);
          } else if (type === constants.STREAM_REQUEST) {
            const result3 = obj2.handleTapStreamRequest(message);
          }
        }
      }
    };
    obj.handleAcceptInstantInvite = function handleAcceptInstantInvite(invite, inviteInstanceId) {
      let closure_1 = inviteInstanceId;
      const code = invite.code;
      if (null != code) {
        function acceptInvite() {
          let obj3;
          let obj4;
          let obj7;
          let obj8;
          if (invite.type === InviteTypes.GUILD) {
            obj = GuildCapUpsellHooks;
            if (obj.isAtGuildCapAndNonPremium()) {
              const obj2 = { initialUpsellKey: constants2.GUILD_CAP, analyticsLocation: obj3, analyticsLocations: items, analyticsProperties: obj4 };
              obj3 = { page: constants.INVITE_EMBED };
              const handleShowUpsellAlert = PremiumUpsellUtilsDefault.handleShowUpsellAlert;
              items = [];
              PremiumUpsellUtilsDefault;
              items[0] = AnalyticsLocationDefault.INVITE_EMBED;
              obj4 = { type: constants3.GUILD_CAP_MODAL_UPSELL };
              const result = handleShowUpsellAlert(obj2);
            }
          }
          const obj5 = { inviteKey: code, context: obj8, callback: obj.handleTransitionToInviteChannel };
          const acceptInvite = InstantInviteActionCreatorsDefault.acceptInvite;
          InstantInviteActionCreatorsDefault;
          if (null != inviteInstanceId) {
            obj7 = { invite_instance_id: tmp4 };
            const obj6 = { invite_instance_id: tmp4 };
          } else {
            obj7 = {};
          }
          obj8 = { location: "Invite Button Embed" };
          const merged = Object.assign(obj7);
          acceptInvite(obj5);
        }
        obj = obj(dependencyMap[144]);
        let obj2 = { onConfirm: acceptInvite };
        if (!obj.handleNSFWGuildInvite(invite, obj2)) {
          acceptInvite();
        }
      }
    };
    obj.handleTransitionToInviteChannel = function handleTransitionToInviteChannel(invite) {
      obj = InstantInviteActionCreatorsDefault;
      obj.transitionToInvite(invite, { forceTransition: true });
    };
    obj.handleTapGiftCodeEmbed = function handleTapGiftCodeEmbed() {

    };
    obj.handleTapGiftCodeAccept = function handleTapGiftCodeAccept(nativeEvent) {
      let content;
      let id;
      let name;
      obj = MessageDataSnowflakeUtils;
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      const giftCode = nativeSyntheticEventData.giftCode;
      const messageId = nativeSyntheticEventData.messageId;
      const currentUser = UserStore.getCurrentUser();
      const tmp2 = dependencyMap;
      if (null != currentUser) {
        if (currentUser.verified) {
          const value = GiftCodeStore.get(giftCode);
          if (null != value) {
            let messageData;
            if (null != value.giftStyle) {
              messageData = obj.getMessageData(messageId);
            }
            if (obj.params.paymentsBlocked) {
              openBlockedPaymentsCountryActionSheetDefault();
            } else {
              const tmp12Result = AnalyticsUtilsDefault;
              tmp12Result.track(closure_41.OPEN_MODAL, { type: "gift_accept", location: null });
              const pushLazy = ModalActionCreatorsDefault.pushLazy;
              const obj3 = { code: giftCode, customMessage: content, soundId: id, emojiName: name };
              content = undefined;
              ModalActionCreatorsDefault;
              const tmp16 = asyncRequire(12115, tmp2.paths);
              if (null != messageData) {
                content = messageData.message.content;
              }
              id = undefined;
              if (messageData != null) {
                const message = messageData.message;
                if (message != null) {
                  const giftInfo = message.giftInfo;
                  if (giftInfo != null) {
                    const sound = giftInfo.sound;
                    if (sound != null) {
                      id = sound.id;
                    }
                  }
                }
              }
              name = undefined;
              if (messageData != null) {
                const message2 = messageData.message;
                if (message2 != null) {
                  const giftInfo2 = message2.giftInfo;
                  if (giftInfo2 != null) {
                    const emoji = giftInfo2.emoji;
                    if (emoji != null) {
                      name = emoji.name;
                    }
                  }
                }
              }
              pushLazy(tmp16, obj3);
            }
          }
        } else {
          const obj2 = EmailVerificationModalActionCreatorsDefault;
          obj2.open();
        }
      }
    };
    obj.handleTapReferralRedeem = function handleTapReferralRedeem() {
      let obj3;
      const tmp = obj;
      obj = obj(dependencyMap[149]);
      if (obj.canOpenPremiumPlanDirectlyForReferralTrial()) {
        const obj2 = { analyticsLocation: obj3, analyticsLocations: items, premiumType: TIER_2.TIER_2 };
        items = [];
        obj3 = { page: constants5.REFERRAL_MESSAGE_EMBED };
        const tmp6 = openPremiumPlanSelectionActionSheetDefault;
        items[0] = AnalyticsLocationDefault.REFERRAL_MESSAGE_EMBED;
        tmp6(obj2);
      } else {
        const obj4 = { screen: constants8.PREMIUM };
        const tmpResult = tmp(dependencyMap[151]);
        tmpResult.openUserSettings(obj4);
      }
    };
    obj.getGiftIntentCtaContext = function getGiftIntentCtaContext(nativeEvent) {
      let giftIntentType;
      let messageId;
      let recipientUserId;
      obj = MessageDataSnowflakeUtils;
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      ({ messageId, recipientUserId, giftIntentType } = nativeSyntheticEventData);
      const obj2 = PremiumGiftingIntentUtils;
      const parseGiftIntentTypeResult = obj2.parseGiftIntentType(giftIntentType);
      if (null == parseGiftIntentTypeResult) {
        return null;
      } else {
        const params = obj.params;
        const message = params.getMessage(messageId);
        let channel_id;
        const tmp3 = obj;
        if (message != null) {
          channel_id = message.channel_id;
        }
        if (channel_id == null) {
          channel_id = tmp3.params.selectedChannelId;
        }
        const obj3 = { channel: ChannelStore.getChannel(channel_id), giftIntentType: parseGiftIntentTypeResult, messageId, recipientUserId };
        return obj3;
      }
    };
    obj.handleTapGiftIntentPrimaryCta = function handleTapGiftIntentPrimaryCta(nativeEvent) {
      let dmProbability;
      let obj3;
      let recipientUserId;
      let tmp3;
      const giftIntentCtaContext = obj.getGiftIntentCtaContext(nativeEvent);
      if (null != giftIntentCtaContext) {
        let DM_CHANNEL;
        ({ channel, recipientUserId } = giftIntentCtaContext);
        const giftIntentType = giftIntentCtaContext.giftIntentType;
        const userAffinity = UserAffinitiesV2Store.getUserAffinity(recipientUserId);
        const obj2 = { gift_intent_type: giftIntentType, affinity: dmProbability, location_stack: items };
        dmProbability = undefined;
        const track = AnalyticsUtilsDefault.track;
        const GIFT_INTENT_ACTION_BUTTON_CLICKED = closure_41.GIFT_INTENT_ACTION_BUTTON_CLICKED;
        AnalyticsUtilsDefault;
        if (userAffinity != null) {
          dmProbability = userAffinity.dmProbability;
        }
        track(GIFT_INTENT_ACTION_BUTTON_CLICKED, obj2);
        obj = { recipientUserId, analyticsLocation: obj3, analyticsLocations: tmp3, navigationParams: { presentation: "card" } };
        let guild_id;
        const openGiftModal = utils_openGiftModal.openGiftModal;
        utils_openGiftModal;
        tmp3 = items;
        if (channel != null) {
          guild_id = channel.guild_id;
        }
        if (null != guild_id) {
          DM_CHANNEL = constants5.GUILD_CHANNEL;
        } else {
          DM_CHANNEL = constants5.DM_CHANNEL;
        }
        obj3 = { page: DM_CHANNEL };
        openGiftModal(obj);
      }
    };
    obj.handleTapGiftIntentSecondaryCta = function handleTapGiftIntentSecondaryCta(nativeEvent) {
      const giftIntentCtaContext = obj.getGiftIntentCtaContext(nativeEvent);
      const tmp2 = null != giftIntentCtaContext && null != giftIntentCtaContext.channel;
      if (tmp2) {
        obj = AnalyticsUtilsDefault;
        const obj2 = { gift_intent_type: giftIntentCtaContext.giftIntentType, cta_type: "send_message", location_stack: items };
        obj.track(closure_41.GIFT_INTENT_CARD_SECONDARY_CTA_CLICKED, obj2);
        const obj4 = { channelId: giftIntentCtaContext.channel.id, giftIntentType: giftIntentCtaContext.giftIntentType };
        const obj3 = ModalActionCreatorsDefault;
        obj3.pushLazy(asyncRequire(12726, dependencyMap.paths), obj4);
      }
    };
    obj.handleGiftIntentCardViewed = function handleGiftIntentCardViewed(nativeEvent) {
      let obj4;
      obj = obj(dependencyMap[42]);
      const giftIntentType = obj.getNativeSyntheticEventData(nativeEvent).giftIntentType;
      const obj2 = obj(dependencyMap[152]);
      const parseGiftIntentTypeResult = obj2.parseGiftIntentType(giftIntentType);
      if (null != parseGiftIntentTypeResult) {
        const obj3 = { name: obj(dependencyMap[156]).ImpressionNames.GIFT_INTENT_CARD, type: obj(dependencyMap[156]).ImpressionTypes.VIEW, properties: obj4 };
        const trackImpression = obj(dependencyMap[155]).trackImpression;
        obj(dependencyMap[155]);
        obj4 = { gift_intent_type: parseGiftIntentTypeResult, num_friend_anniversaries: friendAnniversaries.getFriendAnniversaries().length };
        trackImpression(obj3);
      }
    };
    obj.handleTapEmoji = function handleTapEmoji(nativeEvent) {
      if (!obj.isModalOrActionsheetObstructing()) {
        const contentHandlers = contentHandlers2.contentHandlers;
        contentHandlers.onTapEmoji(nativeEvent);
      }
    };
    obj.handleTapTimestamp = function handleTapTimestamp(nativeEvent) {
      const contentHandlers = obj(dependencyMap[45]).contentHandlers;
      contentHandlers.onTapTimestamp(nativeEvent);
    };
    obj.handleTapInlineCode = function handleTapInlineCode(nativeEvent) {
      const contentHandlers = obj(dependencyMap[45]).contentHandlers;
      contentHandlers.onTapInlineCode(nativeEvent);
    };
    obj.handleTapRoleIcon = function handleTapRoleIcon(nativeEvent) {
      let roleIconSource;
      let roleIconUnicodeEmoji;
      let roleName;
      ({ roleName, roleIconSource, roleIconUnicodeEmoji } = nativeEvent.nativeEvent);
      if (roleName.startsWith(obj(dependencyMap[157]).LEADERBOARD_LEADER_ROLE_NAME_PREFIX)) {
        const tmpResult = obj(dependencyMap[157]);
        const leaderboardLeaderDetailText = tmpResult.getLeaderboardLeaderDetailText();
        const obj2 = { text: leaderboardLeaderDetailText, icon: obj(dependencyMap[159]).MedalIcon, iconColor: nativeDefault.colors.ICON_FEEDBACK_WARNING };
        const open3 = ToastActionCreatorsDefault.open;
        ToastActionCreatorsDefault;
        open3("LEADERBOARD_LEADER_BADGE_TOOLTIP", obj2);
      } else if (roleName.startsWith(obj(dependencyMap[157]).LEADERBOARD_WINNER_ROLE_NAME_PREFIX)) {
        const tmpResult4 = obj(dependencyMap[157]);
        const decodeWinnerDataResult = tmpResult4.decodeWinnerData(roleName.slice(obj(dependencyMap[157]).LEADERBOARD_WINNER_ROLE_NAME_PREFIX.length));
        const tmpResult5 = obj(dependencyMap[157]);
        let leaderboardWinnerDetailText = tmpResult5.getLeaderboardWinnerDetailText(decodeWinnerDataResult);
        if (leaderboardWinnerDetailText == null) {
          const tmpResult6 = obj(dependencyMap[157]);
          leaderboardWinnerDetailText = tmpResult6.getLeaderboardWinnerBadgeText(decodeWinnerDataResult);
        }
        const obj3 = { text: leaderboardWinnerDetailText, icon: obj(dependencyMap[161]).TrophyIcon, iconColor: nativeDefault.colors.ICON_FEEDBACK_WARNING };
        const open2 = ToastActionCreatorsDefault.open;
        ToastActionCreatorsDefault;
        open2("LEADERBOARD_WINNER_BADGE_TOOLTIP", obj3);
      } else {
        let tmp8;
        const _HermesInternal = HermesInternal;
        const open = ToastActionCreatorsDefault.open;
        obj = { text: roleName, icon: null };
        ToastActionCreatorsDefault;
        if (null != roleIconSource) {
          if ("" !== roleIconSource) {
            tmp8 = { type: "image", src: roleIconSource, alt: roleName };
            const obj4 = { type: "image", src: roleIconSource, alt: roleName };
          }
          obj.icon = tmp8;
          open(tmp6, obj);
        }
        if (null != roleIconUnicodeEmoji) {
          tmp8 = { type: "emoji", unicode: roleIconUnicodeEmoji };
          const obj5 = { type: "emoji", unicode: roleIconUnicodeEmoji };
        }
      }
    };
    obj.handleTapVoiceChannelBadge = function handleTapVoiceChannelBadge(nativeEvent) {
      const tmp = obj;
      obj = obj(dependencyMap[42]);
      channel = ChannelStore.getChannel(obj.getNativeSyntheticEventData(nativeEvent).channelId);
      const tmp2 = dependencyMap;
      if (null != channel) {
        const tmpResult = tmp(tmp2[47]);
        const result = tmpResult.navigateToVoiceChannel(channel);
      }
    };
    obj.handleTapGameIcon = function handleTapGameIcon(nativeEvent) {
      let gameApplicationId;
      let timestamp;
      ({ gameApplicationId, timestamp } = nativeEvent.nativeEvent);
      if (!obj.isModalOrActionsheetObstructing()) {
        obj = ActionSheetActionCreatorsDefault;
        const obj2 = { applicationId: gameApplicationId, messageTimestamp: timestamp };
        obj.openLazy(asyncRequire(12730, dependencyMap.paths), "MessageGameIconActionSheet", obj2);
      }
    };
    obj.handleTapSuppressNotificationsIcon = function handleTapSuppressNotificationsIcon() {
      let intl;
      obj = { text: intl.string(obj(dependencyMap[49]).t["RO/KYj"]), icon: obj(dependencyMap[163]).CircleInformationIcon };
      const open = ToastActionCreatorsDefault.open;
      ToastActionCreatorsDefault;
      intl = obj(dependencyMap[49]).intl;
      open("SUPPRESS_NOTIFICATIONS_TOOLTIP", obj);
    };
    obj.handleTapConnectionsRoleTag = function handleTapConnectionsRoleTag(nativeEvent) {
      let channelId;
      let guildId;
      let roleId;
      let userId;
      obj = obj(dependencyMap[42]);
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      ({ userId, guildId, channelId, roleId } = nativeSyntheticEventData);
      const obj2 = ActionSheetActionCreatorsDefault;
      obj2.openLazy(obj(dependencyMap[41])(dependencyMap[164], dependencyMap.paths), "ConnectionsRoleMessageBadgeActionSheet", { userId, guildId, channelId, roleId });
    };
    obj.handleTapTimeoutIcon = function handleTapTimeoutIcon() {
      let intl;
      obj = { text: intl.string(obj(dependencyMap[49]).t["AeYyL+"]), icon: obj(dependencyMap[163]).CircleInformationIcon };
      const open = ToastActionCreatorsDefault.open;
      ToastActionCreatorsDefault;
      intl = obj(dependencyMap[49]).intl;
      open("GUILD_COMMUNICATION_DISABLED_ICON_TOOLTIP_BODY", obj);
    };
    obj.handleReveal = function handleReveal(context) {
      const messageData = obj.getMessageData(context);
      const tmp = obj;
      if (null != messageData) {
        const messageChannel = messageData.messageChannel;
        let tmp6 = null;
        const revealMessage = MessageActionCreatorsDefault.revealMessage;
        const id = messageChannel.id;
        MessageActionCreatorsDefault;
        if (tmp.params.revealedMessageId !== context) {
          tmp6 = context;
        }
        revealMessage(id, tmp6);
      }
    };
    obj.handleTapButtonActionComponent = function handleTapButtonActionComponent(nativeEvent) {
      let componentId;
      let intl;
      let intl2;
      let intl3;
      let message;
      let messageChannel;
      let messageId;
      let tmpResult6;
      obj = MessageDataSnowflakeUtils;
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      ({ messageId, componentId } = nativeSyntheticEventData);
      const messageData = obj.getMessageData(messageId);
      if (null != messageData) {
        ({ messageChannel, message } = messageData);
        let id = message.applicationId;
        if (id == null) {
          id = message.author.id;
        }
        const tmpResult = InteractionComponentUtils;
        const get = tmpResult.flattenComponents(message.components).get;
        tmpResult.flattenComponents(message.components);
        const tmpResult4 = InteractionComponentTypes;
        const value = get(tmpResult4.asComponentId(componentId));
        const tmp7 = null != value && value.type === tmp(2125).ComponentType.BUTTON && null != value.customId;
        if (tmp7) {
          if (value.style !== Server.ButtonStyle.PREMIUM) {
            const obj2 = { componentType: Server.ComponentType.BUTTON, messageId, messageFlags: message.flags, customId: value.customId, componentId: tmpResult6.asComponentId(componentId), applicationId: id, channelId: messageChannel.id, guildId: messageChannel.getGuildId() };
            const executeMessageComponentInteraction = InteractionUtils.executeMessageComponentInteraction;
            InteractionUtils;
            tmpResult6 = InteractionComponentTypes;
            const result = executeMessageComponentInteraction(obj2);
          } else {
            const obj3 = { title: intl.string(intl4.t["ZtdF0+"]), body: intl2.string(intl4.t["0BEZLT"]), confirmText: intl3.string(intl4.t.BddRzS) };
            const show = AlertActionCreatorsDefault.show;
            AlertActionCreatorsDefault;
            intl = tmp(1114).intl;
            intl2 = tmp(1114).intl;
            intl3 = tmp(1114).intl;
            show(obj3);
          }
        }
      }
    };
    obj.handleTapSelectActionComponent = function handleTapSelectActionComponent(nativeEvent) {
      let applicationId;
      let closure_129_1;
      let message;
      let messageChannel;
      let tmpResult6;
      obj = MessageDataSnowflakeUtils;
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      const messageId = nativeSyntheticEventData.messageId;
      const componentId = nativeSyntheticEventData.componentId;
      const messageData = obj.getMessageData(messageId);
      if (null != messageData) {
        ({ messageChannel, message } = messageData);
        ({ flags: closure_129_1, applicationId } = message);
        if (applicationId == null) {
          applicationId = message.author.id;
        }
        const id = messageChannel.id;
        const guildId = messageChannel.getGuildId();
        const tmpResult = InteractionComponentUtils;
        const get = tmpResult.flattenComponents(message.components).get;
        tmpResult.flattenComponents(message.components);
        const tmpResult4 = InteractionComponentTypes;
        const value = get(tmpResult4.asComponentId(componentId));
        if (null != value) {
          const tmpResult5 = InteractionComponentUtils;
          const parents = tmpResult5.getParents(message.components, value);
          let first;
          if (parents != null) {
            first = parents[0];
          }
          let type1;
          if (first != null) {
            type1 = first.type;
          }
          let tmp10;
          if (type1 === Server.ComponentType.LABEL) {
            tmp10 = first;
          }
          let obj2 = {
            channelId: id,
            guildId,
            containerId: messageId,
            labelComponent: tmp10,
            allowEmpty: tmpResult6.canSelectBeEmpty(value, "message"),
            onSubmit(localState) {
                  obj = closure_2_0(closure_2_3[169]);
                  const obj2 = { componentType: value.type, messageId, messageFlags, customId: value.customId, componentId: value.id, applicationId, channelId: id, guildId, localState };
                  const result = obj.executeMessageComponentInteraction(obj2);
                }
          };
          const type = value.type;
          tmpResult6 = InteractionComponentUtils;
          if (Server.ComponentType.STRING_SELECT === type) {
            const openLazy2 = ActionSheetActionCreatorsDefault.openLazy;
            const _HermesInternal2 = HermesInternal;
            ActionSheetActionCreatorsDefault;
            const obj3 = { selectionActionComponent: value };
            const tmp22 = asyncRequire(12733, dependencyMap.paths);
            const combined = "StringSelectComponentActionSheet:" + messageId;
            const merged = Object.assign(obj2);
            openLazy2(tmp22, combined, obj3);
          } else {
            if (Server.ComponentType.USER_SELECT !== type) {
              if (Server.ComponentType.ROLE_SELECT !== type) {
                if (Server.ComponentType.MENTIONABLE_SELECT !== type) {
                  if (Server.ComponentType.CHANNEL_SELECT === type) {
                    const openLazy3 = ActionSheetActionCreatorsDefault.openLazy;
                    const _HermesInternal3 = HermesInternal;
                    ActionSheetActionCreatorsDefault;
                    const obj4 = { selectionActionComponent: value };
                    const tmp32 = asyncRequire(12738, dependencyMap.paths);
                    const combined1 = "ChannelSelectComponentActionSheet:" + messageId;
                    const merged1 = Object.assign(obj2);
                    openLazy3(tmp32, combined1, obj4);
                  }
                }
              }
            }
            const openLazy = ActionSheetActionCreatorsDefault.openLazy;
            const _HermesInternal = HermesInternal;
            ActionSheetActionCreatorsDefault;
            const obj5 = { selectionActionComponent: value };
            const tmp13 = asyncRequire(12735, dependencyMap.paths);
            const combined2 = "MentionableSelectComponentActionSheet:" + messageId;
            const merged2 = Object.assign(obj2);
            openLazy(tmp13, combined2, obj5);
          }
        }
      }
    };
    obj.handleTapComponent = function handleTapComponent(nativeEvent) {
      let componentId;
      let embedId;
      let obj3;
      obj = MessageDataSnowflakeUtils;
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      const messageId = nativeSyntheticEventData.messageId;
      ({ componentId, embedId } = nativeSyntheticEventData);
      const messageData = obj.getMessageData(messageId);
      const tmp2 = dependencyMap;
      if (null != messageData) {
        const message = messageData.message;
        const tmpResult = getRenderedMessages;
        const contentMessage = tmpResult.getRenderedMessages(message).contentMessage;
        const tmpResult5 = getRenderedMessages;
        const renderedComponents = tmpResult5.getRenderedComponents(contentMessage, embedId);
        if (null != renderedComponents) {
          const tmpResult6 = InteractionComponentUtils;
          const get = tmpResult6.flattenComponents(renderedComponents).get;
          tmpResult6.flattenComponents(renderedComponents);
          const tmpResult7 = InteractionComponentTypes;
          const value = get(tmpResult7.asComponentId(componentId));
          if (null != value) {
            const type = message.type;
            const THREAD_STARTER_MESSAGE = closure_53.THREAD_STARTER_MESSAGE;
            if (value.type === Server.ComponentType.OVERFLOW_MENU) {
              const tmp5 = type === THREAD_STARTER_MESSAGE;
              const openLazy = ActionSheetActionCreatorsDefault.openLazy;
              ActionSheetActionCreatorsDefault;
              const obj2 = { component: value, containerProps: obj3 };
              obj3 = { message, shouldDisableInteractiveComponents: tmp5 };
              const tmp8 = asyncRequire(12739, tmp2.paths);
              const tmpResult8 = InteractionComponentUtils;
              openLazy(tmp8, tmpResult8.getOverflowMenuComponentActionSheetKey(messageId, value.id), obj2);
            }
          }
        }
      }
    };
    obj.handleTapWelcomeReply = function handleTapWelcomeReply(nativeEvent) {
      let message;
      let messageChannel;
      obj = MessageDataSnowflakeUtils;
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      const stickerId = nativeSyntheticEventData.stickerId;
      const messageData = obj.getMessageData(nativeSyntheticEventData.messageId);
      if (null != messageData) {
        ({ messageChannel, message } = messageData);
        if (message.type === closure_53.USER_JOIN) {
          const tmpResult = WelcomeCTAUtils;
          const result = tmpResult.handleWelcomeCtaClicked(messageChannel, message, stickerId);
        } else if (message.type === tmp5.ROLE_SUBSCRIPTION_PURCHASE) {
          const tmpResult2 = system_message_GuildRoleSubscriptionSystemMessageUtils;
          const result1 = tmpResult2.handleRoleSubscriptionPurchaseSystemMessageCtaClicked(messageChannel, message, stickerId);
        }
      }
    };
    obj.handleTapInviteToSpeak = function handleTapInviteToSpeak(nativeEvent) {
      let message;
      let messageChannel;
      obj = MessageDataSnowflakeUtils;
      const messageData = obj.getMessageData(obj.getNativeSyntheticEventData(nativeEvent).messageId);
      if (null != messageData) {
        ({ messageChannel, message } = messageData);
        if (message.type === closure_53.STAGE_RAISE_HAND) {
          const tmpResult = StageChannelActionCreators;
          tmpResult.setUserSuppress(messageChannel, message.author.id, false);
          const obj3 = MessageActionCreatorsDefault;
          obj3.deleteMessage(messageChannel.id, message.id, true);
        }
      }
    };
    obj.handleTapAutoModerationActions = function handleTapAutoModerationActions(nativeEvent) {
      let guildIncident;
      let intl;
      let message;
      let messageChannel;
      let tmpResult6;
      obj = MessageDataSnowflakeUtils;
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      const channelId = nativeSyntheticEventData.channelId;
      const messageId = nativeSyntheticEventData.messageId;
      const obj2 = obj;
      const tmp2 = dependencyMap;
      if (!obj.isModalOrActionsheetObstructing()) {
        const messageData = obj2.getMessageData(messageId);
        if (null != messageData) {
          ({ message, messageChannel } = messageData);
          const tmpResult = AutomodMessageUtils;
          if (tmpResult.isAutomodMessageRecord(message)) {
            if (messageChannel.id === channelId) {
              channel = ChannelStore.getChannel(channelId);
              let guild_id;
              const getGuild = GuildStore.getGuild;
              if (channel != null) {
                guild_id = channel.guild_id;
              }
              guild = getGuild(guild_id);
              if (null != guild) {
                const tmpResult4 = AutomodMessageUtils;
                if (tmpResult4.isAutomodMessageRecord(message)) {
                  const tmpResult5 = AutomodMessageUtils;
                  if (tmpResult5.isAutomodNotification(message)) {
                    const obj3 = { source: GuildAntiRaidTypes.GuildIncidentActionSources.MESSAGE, alertType: tmpResult6.getIncidentAlertType(guildIncident), messageId: message.id };
                    guildIncident = GuildIncidentsStore.getGuildIncident(guild.id);
                    const obj4 = { guild, analyticsData: obj3 };
                    tmpResult6 = GuildAntiRaidUtils;
                    const obj8 = ActionSheetActionCreatorsDefault;
                    obj8.openLazy(asyncRequire(12818, tmp2.paths), "GuildIncidentActionsActionSheet", obj4);
                  }
                }
                if (GuildMemberStore.isMember(guild.id, message.author.id)) {
                  const obj5 = { user: message.author, guild };
                  showModerateUserActionSheetDefault(obj5);
                } else {
                  const obj6 = { text: intl.string(intl4.t.UsD2YP), icon: CircleInformationIcon.CircleInformationIcon };
                  const open = ToastActionCreatorsDefault.open;
                  ToastActionCreatorsDefault;
                  intl = tmp(1114).intl;
                  open("GUILD_AUTOMOD_ERROR_MESSAGE_NOT_MEMBER", obj6);
                }
              }
            }
          }
        }
      }
    };
    obj.handleTapAutoModerationFeedback = function handleTapAutoModerationFeedback(nativeEvent) {
      let channelId;
      let content;
      let decisionId;
      let message;
      let messageChannel;
      let messageId;
      obj = MessageDataSnowflakeUtils;
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      ({ messageId, channelId } = nativeSyntheticEventData);
      const messageData = obj.getMessageData(messageId);
      const tmp2 = dependencyMap;
      if (null != messageData) {
        ({ message, messageChannel } = messageData);
        const tmpResult = AutomodMessageUtils;
        if (tmpResult.isAutomodMessageRecord(message)) {
          if (messageChannel.id === channelId) {
            channel = ChannelStore.getChannel(channelId);
            if (null != channel) {
              const tmpResult5 = AutomodMessageUtils;
              if (tmpResult5.isAutomodMessageRecord(message)) {
                const tmpResult6 = AutomodMessageUtils;
                if (tmpResult6.isAutomodNotification(message)) {
                  const obj2 = { guildId: channel.guild_id, messageId };
                  const obj5 = ActionSheetActionCreatorsDefault;
                  obj5.openLazy(asyncRequire(12857, tmp2.paths), "GuildRaidResolveActionSheet", obj2);
                }
              }
              const tmpResult7 = AutomodMessageUtils;
              const result = tmpResult7.extractAutomodMessageFields(message);
              ({ decisionId, content } = result);
              const tmpResult8 = GuildAutomodActionActionCreators;
              tmpResult8.openSubmitFeedback(messageId, content, decisionId, channel);
            }
          }
        }
      }
    };
    obj.handleTransitionToThread = function handleTransitionToThread(arg0, arg1, source) {
      channel = ChannelStore.getChannel(arg1);
      if (null != channel) {
        obj = obj(dependencyMap[184]);
        const obj2 = { source, navigationReplace: false };
        obj.transitionToThread(channel, obj2);
      }
    };
    obj.handleTransitionToMessage = function handleTransitionToMessage(guildId, id, flaggedMessageId) {
      obj = obj(dependencyMap[184]);
      obj.transitionToMessage(id, flaggedMessageId, { navigationReplace: false });
    };
    obj.handleTapFollowForumPost = function handleTapFollowForumPost(nativeEvent) {
      obj = MessageDataSnowflakeUtils;
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      const channelId = nativeSyntheticEventData.channelId;
      const messageData = obj.getMessageData(nativeSyntheticEventData.messageId);
      if (null != messageData) {
        const messageChannel = messageData.messageChannel;
        const tmpResult = messages_MessagesUtils;
        const result = tmpResult.handleToggleFollowForumPost(messageChannel, JoinedThreadsStore.hasJoined(channelId));
      }
    };
    obj.handleTapShareForumPost = function handleTapShareForumPost(nativeEvent) {
      let channelId;
      let guildId;
      obj = obj(dependencyMap[42]);
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      ({ guildId, channelId } = nativeSyntheticEventData);
      const obj2 = obj(dependencyMap[62]);
      const obj3 = { section: constants6.CHANNEL };
      const result = obj2.handleCopyLinkForumPost(guildId, channelId, obj3);
    };
    obj.handleTapSeeMore = function handleTapSeeMore() {

    };
    obj.handleCopyText = function handleCopyText(nativeEvent) {
      const text = nativeEvent.nativeEvent.text;
      obj = obj(dependencyMap[185]);
      obj.copy(text);
      const obj2 = obj(dependencyMap[186]);
      const result = obj2.presentCopiedToClipboard();
    };
    obj.handleTapTag = function handleTapTag(nativeEvent) {
      obj = MessageDataSnowflakeUtils;
      const messageData = obj.getMessageData(obj.getNativeSyntheticEventData(nativeEvent).messageId);
    };
    obj.handleTapOpTag = function handleTapOpTag() {
      let intl;
      const open = ToastActionCreatorsDefault.open;
      obj = { text: intl.string(intl4.t.uN6Emt) };
      ToastActionCreatorsDefault;
      const combined = "FORUM_OP-" + obj.params.selectedChannelId;
      intl = intl4.intl;
      open(combined, obj);
    };
    obj.handleMediaAttachmentPlaybackStarted = function handleMediaAttachmentPlaybackStarted(nativeEvent) {
      let closure_129_0;
      let isVoiceMessage;
      let messageId;
      let startDurationSecs;
      let totalDurationSecs;
      obj = MessageDataSnowflakeUtils;
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      ({ messageId, totalDurationSecs, startDurationSecs, isVoiceMessage, attachmentId: closure_129_0 } = nativeSyntheticEventData);
      const messageData = obj.getMessageData(messageId);
      if (null != messageData) {
        if (undefined !== isVoiceMessage) {
          if (!isVoiceMessage) {
            const message = messageData.message;
            const contentMessage = message.getContentMessage();
            let found;
            if (contentMessage != null) {
              const attachments = contentMessage.attachments;
              found = attachments.find((id) => id.id === closure_1_0);
            }
            if (null != found) {
              const tmpResult = MediaAnalytics;
              const result = tmpResult.logMediaAttachmentPlaybackStarted(messageData.messageChannel, found, totalDurationSecs, messageId, startDurationSecs, messageData.message.author.id);
            }
          }
        }
        const tmpResult2 = VoiceMessageAnalytics;
        const result1 = tmpResult2.logVoiceMessagePlaybackStarted(messageId, totalDurationSecs, startDurationSecs, messageData.message.author.id);
      }
    };
    obj.handleMediaAttachmentPlaybackEnded = function handleMediaAttachmentPlaybackEnded(nativeEvent) {
      let closure_129_0;
      let durationListeningSecs;
      let endDurationSecs;
      let isVoiceMessage;
      let messageId;
      let totalDurationSecs;
      obj = MessageDataSnowflakeUtils;
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      ({ messageId, totalDurationSecs, endDurationSecs, durationListeningSecs, isVoiceMessage, attachmentId: closure_129_0 } = nativeSyntheticEventData);
      const messageData = obj.getMessageData(messageId);
      if (null != messageData) {
        if (undefined !== isVoiceMessage) {
          if (!isVoiceMessage) {
            const message = messageData.message;
            const contentMessage = message.getContentMessage();
            let found;
            if (contentMessage != null) {
              const attachments = contentMessage.attachments;
              found = attachments.find((id) => id.id === closure_1_0);
            }
            if (null != found) {
              const tmpResult = MediaAnalytics;
              const result = tmpResult.logMediaAttachmentPlaybackEnded(messageId, totalDurationSecs, endDurationSecs, messageData.message.author.id, durationListeningSecs, found);
            }
          }
        }
        const tmpResult2 = VoiceMessageAnalytics;
        const result1 = tmpResult2.logVoiceMessagePlaybackEnded(messageId, totalDurationSecs, endDurationSecs, messageData.message.author.id, durationListeningSecs);
      }
    };
    obj.handleVoiceMessagePlaybackFailed = function handleVoiceMessagePlaybackFailed(nativeEvent) {
      let errorMessage;
      let intl;
      let messageId;
      obj = obj(dependencyMap[42]);
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      ({ messageId, errorMessage } = nativeSyntheticEventData);
      const logVoiceMessagePlaybackFailed = obj(dependencyMap[187]).logVoiceMessagePlaybackFailed;
      obj(dependencyMap[187]);
      if (errorMessage == null) {
        errorMessage = null;
      }
      const result = logVoiceMessagePlaybackFailed(messageId, errorMessage);
      const open = ToastActionCreatorsDefault.open;
      const obj2 = { text: intl.string(obj(dependencyMap[49]).t.gRHMh8), icon: obj(dependencyMap[163]).CircleInformationIcon };
      ToastActionCreatorsDefault;
      const combined = "AUDIO_PLAYBACK_FAILED-" + messageId;
      intl = tmp(tmp2[49]).intl;
      open(combined, obj2);
    };
    let closure_0 = _asyncToGenerator(async (arg0, value) => {
      let canViewChannelResult;
      let currentUser;
      let guildId;
      let isMember;
      let parentChannelId;
      let threadId;
      let v1;
      closure_0 = arg0;
      if (c1 === 2) {
        c1 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp2 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: "+95" };
        }
      } else {
        try {
          c1 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              c1 = 3;
              throw value;
            } else if (arg0 === 2) {
              c1 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              const obj10 = closure_0(c3[42]);
              const nativeSyntheticEventData = obj10.getNativeSyntheticEventData(closure_0);
              ({ guildId, parentChannelId, threadId } = nativeSyntheticEventData);
              const messageId = nativeSyntheticEventData.messageId;
              isMember = isMember.isMember;
              currentUser = currentUser.getCurrentUser();
              let id;
              if (currentUser != null) {
                id = currentUser.id;
              }
              const isMemberResult = isMember(guildId, id);
              channel = channel.getChannel(parentChannelId);
              const obj5 = { media_post_id: threadId, can_access: canViewChannelResult, is_member: isMemberResult };
              canViewChannelResult = null != channel;
              const trackWithMetadata = closure_0(c3[89]).trackWithMetadata;
              const MEDIA_POST_PREVIEW_EMBED_CLICKED = constants.MEDIA_POST_PREVIEW_EMBED_CLICKED;
              const tmp21Result = closure_0(c3[89]);
              if (canViewChannelResult) {
                const tmp21Result3 = closure_0(c3[189]);
                canViewChannelResult = tmp21Result3.canViewChannel(channel);
              }
              trackWithMetadata(MEDIA_POST_PREVIEW_EMBED_CLICKED, obj5);
              if (isMemberResult) {
                const tmp21Result4 = closure_0(c3[184]);
                const result = tmp21Result4.tryTransitionToThreadMessage(parentChannelId, threadId, messageId);
              } else {
                c3 = 1;
                const obj6 = { channelId: parentChannelId };
                const obj4 = c2(c3[190]);
                c2 = 2;
                c1 = 1;
                const obj7 = { value: obj4.startLurking(guildId, {}, obj6), done: false };
                return obj7;
              }
            }
          } else if (1 === tmp3) {
            c3 = 0;
          } else if (arg0 === 1) {
            c1 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c1 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            c3 = 0;
          }
          c1 = 3;
          return { value: "JSON", done: "+95" };
        } catch (tmp14) {
          if (0 === c3) {
            c1 = 3;
            throw tmp14;
          } else {
            c2 = 1;
          }
        }
      }
    });
    obj.handleTapPostPreviewEmbed = function() {
      return closure_0(...arguments);
    };
    obj.handleTapDismissMediaPostSharePrompt = function handleTapDismissMediaPostSharePrompt(nativeEvent) {
      obj = obj(dependencyMap[42]);
      const messageId = obj.getNativeSyntheticEventData(nativeEvent).messageId;
      const dismissMediaPostSharePrompt = MediaChannelActionCreatorsAll.dismissMediaPostSharePrompt;
      MediaChannelActionCreatorsAll;
      const obj2 = SnowflakeUtilsDefault;
      const result = dismissMediaPostSharePrompt(obj2.castMessageIdAsChannelId(messageId));
    };
    obj.handleTapObscuredMediaLearnMore = function handleTapObscuredMediaLearnMore(nativeEvent) {
      let attachmentId;
      let channelId;
      let embedId;
      let messageId;
      obj = obj(dependencyMap[42]);
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      ({ messageId, channelId, attachmentId, embedId } = nativeSyntheticEventData);
      const obj2 = ActionSheetActionCreatorsDefault;
      obj2.openLazy(obj(dependencyMap[41])(dependencyMap[192], dependencyMap.paths), "ExplicitMediaLearnMore", { messageId, channelId, attachmentId, embedId });
    };
    obj.onTapObscuredMediaToggle = function onTapObscuredMediaToggle(nativeEvent) {
      let attachmentId;
      let channelId;
      let embedId;
      let isReveal;
      let messageId;
      obj = obj(dependencyMap[42]);
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      ({ messageId, channelId, isReveal, attachmentId, embedId } = nativeSyntheticEventData);
      const obj2 = obj(dependencyMap[193]);
      const tmp4 = isReveal && obj2.shouldAgeVerifyForExplicitMedia();
      if (tmp4) {
        const obj3 = { entryPoint: obj(dependencyMap[195]).AgeVerificationModalEntryPoint.OBSCURED_MEDIA };
        const showAgeVerificationGetStartedModal = AgeVerificationActionCreatorsDefault.showAgeVerificationGetStartedModal;
        AgeVerificationActionCreatorsDefault;
        const result = showAgeVerificationGetStartedModal(obj3);
      }
      const tmpResult = obj(dependencyMap[193]);
      const result1 = tmpResult.trackToggleMediaObscurityV2({ obscure: isReveal });
    };
    obj.handleTapSafetyPolicyNoticeEmbed = function handleTapSafetyPolicyNoticeEmbed(nativeEvent) {
      obj = obj(dependencyMap[42]);
      const classificationId = obj.getNativeSyntheticEventData(nativeEvent).classificationId;
      const obj2 = ModalActionCreatorsDefault;
      obj2.pushLazy(obj(dependencyMap[41])(dependencyMap[196], dependencyMap.paths), { classificationId, shouldRedirectToAccountStanding: true });
    };
    obj.handleTapSafetySystemNotificationCta = function handleTapSafetySystemNotificationCta(nativeEvent) {
      let ctaKey;
      let ctaType;
      ({ ctaType, ctaKey } = nativeEvent.nativeEvent);
      if (constants11.POLICY_VIOLATION_DETAIL === ctaType) {
        if (null != ctaKey) {
          const obj3 = { classificationId: ctaKey, shouldRedirectToAccountStanding: true };
          const obj2 = ModalActionCreatorsDefault;
          obj2.pushLazy(obj(dependencyMap[41])(dependencyMap[196], dependencyMap.paths), obj3);
        }
      } else if (tmp.LEARN_MORE_LINK === ctaType) {
        if (null != ctaKey) {
          obj = LinkingDefault;
          obj.openURL(ctaKey);
        }
      }
    };
    obj.handleTapPollAnswer = function handleTapPollAnswer(arg0) {
      const replaceCorrectMessageParams = obj.replaceCorrectMessageParams;
      obj = MessageDataSnowflakeUtils;
      const result = replaceCorrectMessageParams(obj.castNativeSyntheticEventData(arg0));
      if (null != result) {
        const obj2 = PollsActionCreatorsDefault;
        const result1 = obj2.handlePollAnswerTapped(result);
      }
    };
    obj.handleTapPollSubmitVote = function handleTapPollSubmitVote(arg0) {
      const replaceCorrectMessageParams = obj.replaceCorrectMessageParams;
      obj = MessageDataSnowflakeUtils;
      const result = replaceCorrectMessageParams(obj.castNativeSyntheticEventData(arg0));
      if (null != result) {
        const obj2 = PollsActionCreatorsDefault;
        obj2.handlePollSubmitVote(result);
      }
    };
    obj.handleTapPollAction = function handleTapPollAction(arg0) {
      const replaceCorrectMessageParams = obj.replaceCorrectMessageParams;
      obj = MessageDataSnowflakeUtils;
      const result = replaceCorrectMessageParams(obj.castNativeSyntheticEventData(arg0));
      if (null != result) {
        const obj2 = PollsActionCreatorsDefault;
        const result1 = obj2.handlePollActionTapped(result);
      }
    };
    obj.handleLongPressPollImage = function handleLongPressPollImage(arg0) {
      let message;
      let messageChannel;
      const replaceCorrectMessageParams = obj.replaceCorrectMessageParams;
      const obj2 = MessageDataSnowflakeUtils;
      const result = replaceCorrectMessageParams(obj2.castNativeSyntheticEventData(arg0));
      if (null != result) {
        const messageData = obj.getMessageData(result.messageId);
        if (null != messageData) {
          ({ message, messageChannel } = messageData);
          const attachments = message.attachments;
          const findIndexResult = attachments.findIndex((id) => id.id === result.attachmentId);
          if (null != findIndexResult) {
            const tmpResult = MediaSourceUtil;
            const result1 = tmpResult.extractMediaSourcesFromMessage(message, message, messageChannel.guild_id);
            const obj3 = { initialSources: result1, initialIndex: findIndexResult, originViewOrOriginLayout: result.layout, analyticsSource: "Channel", channelId: messageChannel.id };
            const tmpResult2 = openMediaModal;
            tmpResult2.openMediaModal(obj3);
          }
        }
      }
    };
    obj.handleTapCtaButton = function handleTapCtaButton(nativeEvent) {
      let callback;
      let channelId;
      let messageId;
      obj = obj(dependencyMap[42]);
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      ({ channelId, callback, messageId } = nativeSyntheticEventData);
      if (obj(dependencyMap[200]).CtaButtonType.MARK_AS_FALSE_POSITIVE === callback) {
        const tmpResult = obj(dependencyMap[201]);
        const result = tmpResult.handleSenderFalsePositiveFlow(channelId, messageId);
      } else if (obj(dependencyMap[200]).CtaButtonType.AGE_VERIFICATION_RETRY === callback) {
        const obj2 = { entryPoint: obj(dependencyMap[195]).AgeVerificationModalEntryPoint.SYSTEM_DM_RETRY_BUTTON };
        const showAgeVerificationGetStartedModal = AgeVerificationActionCreatorsDefault.showAgeVerificationGetStartedModal;
        AgeVerificationActionCreatorsDefault;
        const result1 = showAgeVerificationGetStartedModal(obj2);
        const tmpResult7 = obj(dependencyMap[195]);
        const result2 = tmpResult7.trackAgeVerificationDmClicked(tmp(tmp2[195]).AgeVerificationDmCta.RETRY, channelId);
      } else if (obj(dependencyMap[200]).CtaButtonType.CONNECT_TO_TEEN === callback) {
        const tmpResult8 = obj(dependencyMap[202]);
        if (!tmpResult8.resumeFamilyCenterConnection()) {
          const obj3 = { screen: constants8.FAMILY_CENTER };
          const tmpResult9 = obj(dependencyMap[151]);
          tmpResult9.openUserSettings(obj3);
        }
        const tmpResult10 = obj(dependencyMap[195]);
        const result3 = tmpResult10.trackAgeVerificationDmClicked(tmp(tmp2[195]).AgeVerificationDmCta.CONNECT_TO_TEEN, channelId);
      } else if (obj(dependencyMap[200]).CtaButtonType.AGE_VERIFICATION_MANUAL_REVIEW === callback) {
        const tmpResult11 = obj(dependencyMap[203]);
        const result4 = tmpResult11.handleManualReviewCta();
        const tmpResult12 = obj(dependencyMap[195]);
        const result5 = tmpResult12.trackAgeVerificationDmClicked(tmp(tmp2[195]).AgeVerificationDmCta.MANUAL_REVIEW, channelId);
      }
    };
    obj.handleMessageAccessibilityAction = function handleMessageAccessibilityAction(nativeEvent) {
      let getUser;
      let id1;
      let id2;
      obj = MessageDataSnowflakeUtils;
      const messageId = obj.getNativeSyntheticEventData(nativeEvent).messageId;
      const obj2 = MessageAccessibilityActions;
      const messageAccessibilityActionFromLabel = obj2.getMessageAccessibilityActionFromLabel(nativeEvent.nativeEvent.action);
      const params = obj.params;
      const chatInputRef = params.chatInputRef;
      const message = params.getMessage(messageId);
      const tmp4 = obj;
      if (null != message) {
        channel = ChannelStore.getChannel(message.channel_id);
        if (MessageAccessibilityActions.MessageAccessibilityAction.VIEW_PROFILE === messageAccessibilityActionFromLabel) {
          let id;
          if (message.type === closure_53.FRIEND_REQUEST_ACCEPTED) {
            if (null != channel) {
              if (channel.isDM()) {
                id = channel.getRecipientId();
              }
              if (null != id) {
                const obj3 = { userId: id, channelId: id1, messageId };
                id1 = undefined;
                const tmp12 = showUserProfileActionSheetDefault;
                if (channel != null) {
                  id1 = channel.id;
                }
                tmp12(obj3);
              }
            }
          }
          const author2 = message.author;
          if (author2 != null) {
            id = author2.id;
          }
        } else if (MessageAccessibilityActions.MessageAccessibilityAction.REPLY === messageAccessibilityActionFromLabel) {
          if (null != channel) {
            const obj4 = { message, channel, chatInputRef, actionSource: "a11y_action" };
            replyToMessageDefault(obj4);
          }
        } else if (MessageAccessibilityActions.MessageAccessibilityAction.ADD_REACTION === messageAccessibilityActionFromLabel) {
          if (null != channel) {
            const tmpResult = reactions_ReactionUtils;
            const result = tmpResult.handleAddNewReactions(channel, message.id);
          }
        } else if (MessageAccessibilityActions.MessageAccessibilityAction.MESSAGE_ACTIONS_MENU === messageAccessibilityActionFromLabel) {
          if (null != channel) {
            const obj5 = { channel, message, canAddNewReactions: canAddNewReactionsDefault(channel), user: getUser(id2), chatInputRef: tmp4.params.chatInputRef };
            const showLongPressMessageActionSheet = showLongPressMessageActionSheet2.showLongPressMessageActionSheet;
            showLongPressMessageActionSheet2;
            id2 = undefined;
            getUser = UserStore.getUser;
            if (message != null) {
              const author = message.author;
              if (author != null) {
                id2 = author.id;
              }
            }
            const result1 = showLongPressMessageActionSheet(obj5);
          }
        } else if (MessageAccessibilityActions.MessageAccessibilityAction.ADD_QUICK_REACTION === messageAccessibilityActionFromLabel) {
          if (null != channel) {
            const tmpResult4 = DoubleTapToReactUtils;
            const result2 = tmpResult4.handleAddDefaultDoubleTapReaction(message, channel);
          }
        } else if (MessageAccessibilityActions.MessageAccessibilityAction.EDIT_GDM === messageAccessibilityActionFromLabel) {
          if (null != channel) {
            const obj6 = { channelId: channel.id };
            showChatGDMCustomizeActionSheetDefault(obj6);
          }
        } else if (MessageAccessibilityActions.MessageAccessibilityAction.OPEN_PINS === messageAccessibilityActionFromLabel) {
          openPinnedMessagesDefault(message.channel_id, "pinned-message-system-message");
        } else if (MessageAccessibilityActions.MessageAccessibilityAction.JUMP_TO_MESSAGE === messageAccessibilityActionFromLabel) {
          jumpToReferencedMessageDefault(message);
        }
      }
    };
    obj.handleTapForwardFooter = function handleTapForwardFooter(nativeEvent) {
      obj = MessageDataSnowflakeUtils;
      const params = obj.params;
      const message = params.getMessage(obj.getNativeSyntheticEventData(nativeEvent).messageId);
      if (null != message) {
        handleForwardBreadcrumbDefault(message);
      }
    };
    obj.handleTapInlineForward = function handleTapInlineForward(nativeEvent) {
      let str;
      let tmp8;
      obj = MessageDataSnowflakeUtils;
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      const params = obj.params;
      const message = params.getMessage(nativeSyntheticEventData.messageId);
      if (null != message) {
        const tmpResult = getInlineForwardOptions;
        const inlineForwardOptions = tmpResult.getInlineForwardOptions(message, nativeSyntheticEventData);
        if (null != inlineForwardOptions) {
          const _Object = Object;
          const length = Object.keys(inlineForwardOptions).length;
          if (nativeEvent.nativeEvent.triggerHaptic) {
            const tmpResult3 = HapticUtils;
            const result = tmpResult3.triggerHapticFeedback(haptics_HapticFeedbackTypesDefault.IMPACT_LIGHT);
          }
          const obj2 = { message, source: str, forwardOptions: tmp8 };
          str = nativeEvent.nativeEvent.location;
          const openForwardModal = ForwardModalUtils.openForwardModal;
          ForwardModalUtils;
          if (str == null) {
            str = "inline-button";
          }
          tmp8 = undefined;
          if (0 !== length) {
            tmp8 = inlineForwardOptions;
          }
          openForwardModal(obj2);
        }
      }
    };
    obj.handleTapSoundmoji = function handleTapSoundmoji(nativeEvent) {
      obj = obj(dependencyMap[42]);
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      openSoundmojiActionSheetDefault(nativeSyntheticEventData);
    };
    obj.handleTapClanTagChiplet = function handleTapClanTagChiplet(nativeEvent) {
      const tmp = obj;
      obj = obj(dependencyMap[42]);
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      const tmp4 = null != nativeSyntheticEventData && null != nativeSyntheticEventData.guildId;
      if (tmp4) {
        const openLazy = ActionSheetActionCreatorsDefault.openLazy;
        const _HermesInternal = HermesInternal;
        ActionSheetActionCreatorsDefault;
        const obj2 = { guildId: nativeSyntheticEventData.guildId };
        const tmp7 = tmp(dependencyMap[41])(dependencyMap[71], dependencyMap.paths);
        openLazy(tmp7, "GuildProfileActionSheet:" + nativeSyntheticEventData.guildId, obj2);
      }
    };
    obj.handleTapContentInventoryEntryEmbed = function handleTapContentInventoryEntryEmbed(nativeEvent) {
      obj = MessageDataSnowflakeUtils;
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      const messageId = nativeSyntheticEventData.messageId;
      const tmp4 = _objectWithoutProperties(nativeSyntheticEventData, closure_4);
      const message = obj.params.getMessage(messageId);
      if (null != message) {
        const obj2 = { message, authorId: null, contentId: null, tappedElement: null };
        ({ authorId: obj3.authorId, contentId: obj3.contentId, tappedElement: obj3.tappedElement } = tmp4);
        const tmpResult = ContentInventoryActionCreators;
        const result = tmpResult.onTapContentInventoryEntryEmbed(obj2);
      }
    };
    obj.handleTapCheckpointCard = function handleTapCheckpointCard(nativeEvent) {
      obj = MessageDataSnowflakeUtils;
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      const messageId = nativeSyntheticEventData.messageId;
      const tmp4 = _objectWithoutProperties(nativeSyntheticEventData, closure_5);
      const message = obj.params.getMessage(messageId);
      if (null != message) {
        const obj2 = { message, authorId: tmp4.authorId };
        const tmpResult = onTapCheckpointCard;
        tmpResult.onTapCheckpointCard(obj2);
      }
    };
    obj.handleTapAppMessageEmbed = function handleTapAppMessageEmbed(nativeEvent) {
      obj = MessageDataSnowflakeUtils;
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      const message = obj.params.getMessage(nativeSyntheticEventData.messageId);
      if (null != message) {
        const obj2 = { message };
        const handleTapAppMessageEmbed = tmp(13260).handleTapAppMessageEmbed;
        createAppMessageEmbed;
        const merged = Object.assign(nativeSyntheticEventData);
        const result = handleTapAppMessageEmbed(obj2);
      }
    };
    obj.handleTapPreviewSharedClientTheme = function handleTapPreviewSharedClientTheme(nativeEvent) {
      obj = MessageDataSnowflakeUtils;
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      const message = obj.params.getMessage(nativeSyntheticEventData.messageId);
      if (null != message) {
        const obj2 = { message };
        const handleTapPreviewSharedClientTheme = tmp(13268).handleTapPreviewSharedClientTheme;
        previewSharedClientTheme;
        const merged = Object.assign(nativeSyntheticEventData);
        const result = handleTapPreviewSharedClientTheme(obj2);
      }
    };
    obj.handleSharedClientThemeViewed = function handleSharedClientThemeViewed(nativeEvent) {
      obj = MessageDataSnowflakeUtils;
      const nativeSyntheticEventData = obj.getNativeSyntheticEventData(nativeEvent);
      const message = obj.params.getMessage(nativeSyntheticEventData.messageId);
      if (null != message) {
        const obj2 = { message };
        const handleSharedClientThemeViewed = tmp(13271).handleSharedClientThemeViewed;
        sharedClientThemeViewed;
        const merged = Object.assign(nativeSyntheticEventData);
        const result = handleSharedClientThemeViewed(obj2);
      }
    };
    obj.getParams = getParams;
    return obj;
  }
  replaceCorrectMessageParams(nativeEvent) {
    let channel_id;
    let id;
    let obj7;
    const self = this;
    nativeEvent = nativeEvent.nativeEvent;
    const message = this.params.getMessage(nativeEvent.messageId);
    if (null != message) {
      if (message.type === constants9.THREAD_STARTER_MESSAGE) {
        const messageReference = message.messageReference;
        if (null != messageReference) {
          let tmp13;
          if (null != MessageStore.getMessage(messageReference.channel_id, messageReference.message_id)) {
            const obj2 = {};
            const merged = Object.assign(nativeEvent);
            ({ message_id: obj4.messageId, channel_id: obj4.channelId } = messageReference);
            tmp13 = obj2;
          } else {
            const handleLongPressMessage = self.handleLongPressMessage;
            const obj3 = { nativeEvent: obj7 };
            const merged1 = Object.assign(nativeEvent);
            obj7 = { mediaIndex: 0, mediaType: "" };
            const merged2 = Object.assign(nativeEvent);
            const result = handleLongPressMessage(obj3);
          }
          return tmp13;
        }
      } else {
        const obj = { messageId: id, channelId: channel_id };
        ({ id, channel_id } = message);
        const merged3 = Object.assign(nativeEvent);
        return obj;
      }
    }
  }
}
Object.defineProperty(MessagesHandlers.prototype, "params", {
  get: function params() {
    return this.getParams();
  },
  set: undefined
});

export { MessagesHandlers };
