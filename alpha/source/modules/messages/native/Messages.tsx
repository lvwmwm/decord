// Module ID: 11824
// Function ID: 11825
// Name: Messages
// Dependencies: [32, 19, 5243, 5090, 7799, 2171, 11825, 9754, 5435, 11826, 6118, 5660, 8662, 11566, 11570, 11827, 7668, 8461, 8416, 5872, 6066, 8679, 8430, 11828, 8431, 7608, 11829, 11830, 6059, 11831, 11832, 8433, 11686, 5176, 8282, 2196, 1193, 502, 5091, 11833, 11834, 5154, 5113, 6076, 5860, 6168, 5174, 5623, 5451, 5434, 5446, 8437, 1389, 5447, 6628, 11863, 5452, 1071, 11567, 1391, 21, 504, 12, 558, 7667, 1257, 5066, 11864, 11871, 11875, 11878, 11887, 9729, 6056, 2180, 8488, 6091, 8572, 8567, 11716, 11717, 11518, 8482, 10251, 11891, 5829, 11688, 11892, 11895, 11565, 8921, 5888, 11572, 8678, 11896, 11900, 8697, 5871, 11901, 11907, 11915, 10613, 11916, 2]

// Module 11824 (Messages)
import GlobalUtils from "GlobalUtils" /* 1257 */;
import messages_MessagesUtils from "messages/MessagesUtils" /* 11518 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11567 */;
import DimensionActionCreatorsDefault from "DimensionActionCreators" /* 11895 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5243 */;
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5090 */;
import ApplicationAssetsStore from "ApplicationAssetsStore" /* 7799 */;
import ApplicationStore from "ApplicationStore" /* 2171 */;
import BuildOverrideStore from "BuildOverrideStore" /* 11825 */;
import CacheStore from "CacheStore" /* 9754 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5435 */;
import VoiceChannelStartTimeStore from "VoiceChannelStartTimeStore" /* 11826 */;
import EmojiStore from "EmojiStore" /* 6118 */;
import ExperimentStore from "ExperimentStore" /* 5660 */;
import ExplicitMediaStore from "ExplicitMediaStore" /* 8662 */;
import GameOrganizationInviteStore from "GameOrganizationInviteStore" /* 11566 */;
import GameOrganizationApplicationConfigStore from "GameOrganizationApplicationConfigStore" /* 11570 */;
import GameOrganizationGameStore from "GameOrganizationGameStore" /* 11827 */;
import ApplicationDirectoryApplicationsStore from "ApplicationDirectoryApplicationsStore" /* 7668 */;
import BasicGuildStore from "BasicGuildStore" /* 8461 */;
import GuildAutomodMessageStore from "GuildAutomodMessageStore" /* 8416 */;
import GuildScheduledEventStore from "GuildScheduledEventStore" /* 5872 */;
import GuildTemplateStore from "GuildTemplateStore" /* 6066 */;
import LocalInteractionComponentStateStore from "LocalInteractionComponentStateStore" /* 8679 */;
import InteractionStore from "InteractionStore" /* 8430 */;
import MediaPostEmbedStore from "MediaPostEmbedStore" /* 11828 */;
import MediaPostSharePromptStore from "MediaPostSharePromptStore" /* 8431 */;
import AuthorizedAppsStore from "AuthorizedAppsStore" /* 7608 */;
import FamilyCenterPendingConnectionStore from "FamilyCenterPendingConnectionStore" /* 11829 */;
import PollsInteractionStore from "PollsInteractionStore" /* 11830 */;
import ReferralTrialStore from "ReferralTrialStore" /* 6059 */;
import PushFeedbackStore from "PushFeedbackStore" /* 11831 */;
import PendingReplyStore from "PendingReplyStore" /* 11832 */;
import ReferencedMessageStore from "ReferencedMessageStore" /* 8433 */;
import SummaryStore from "SummaryStore" /* 11686 */;
import JoinedThreadsStore from "JoinedThreadsStore" /* 5176 */;
import ThreadMessageStore from "ThreadMessageStore" /* 8282 */;
import LocaleStore from "LocaleStore" /* 2196 */;
import ThemeStore from "ThemeStore" /* 1193 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ChannelStore from "ChannelStore" /* 5091 */;
import EditMessageStore from "EditMessageStore" /* 11833 */;
import GiftCodeStore from "GiftCodeStore" /* 11834 */;
import GuildMemberStore from "GuildMemberStore" /* 5154 */;
import GuildStore from "GuildStore" /* 5113 */;
import GuildVerificationStore from "GuildVerificationStore" /* 6076 */;
import InviteStore from "InviteStore" /* 5860 */;
import MessageStore from "MessageStore" /* 6168 */;
import PermissionStore from "PermissionStore" /* 5174 */;
import PresenceStore from "PresenceStore" /* 5623 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5451 */;
import ReadStateStore from "ReadStateStore" /* 5434 */;
import SessionsStore from "SessionsStore" /* 5446 */;
import UploadStore from "UploadStore" /* 8437 */;
import UserStore from "UserStore" /* 1389 */;
import VoiceStateStore from "VoiceStateStore" /* 5447 */;
import SKUStore from "SKUStore" /* 6628 */;
import ActivityLauncherStore from "ActivityLauncherStore" /* 11863 */;
import SortedVoiceStateStore from "SortedVoiceStateStore" /* 5452 */;
import Constants from "Constants" /* 1071 */;
import PremiumConstants from "PremiumConstants" /* 1391 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

let invites, messageReference, relevantUserTrialOffer, set, state, voiceStatesForChannelAlt;

let closure_30;
let closure_31;
let closure_61;
let closure_62;
let closure_63;
let closure_64;
let closure_65;
let closure_67;
let closure_68;
let closure_69;
let closure_70;
class MessagesConnected {
  constructor(ref) {
    let TIER_2;
    let acceptingGiftCodes;
    let appDirectoryEmbedApplicationFetchStates;
    let appDirectoryEmbedApplications;
    let channelId;
    let communicationDisabledVersion;
    let configs;
    let displayNameStylesEnabled;
    let eligible;
    let fetchingSkuIds;
    let games;
    let guildTemplates;
    let hasLoadedExperiments;
    let id2;
    let invalidAppDirectoryEmbedApplicationIds;
    let isFetchingCurrentQuests;
    let items88;
    let locale;
    let mediaPostEmbeds;
    let messageInteractionStates;
    let messagesVersion;
    let officialMessageColor;
    let officialMessageStyle;
    let pendingConnection;
    let quests;
    let resolvedGiftCodes;
    let resolvingGiftCodes;
    let roleStyle;
    let rsvpVersion;
    let saturation;
    let startTime;
    let theme;
    let tmp29;
    let tmp75;
    let tmp76;
    let unloadableContentEntryMessageIds;
    let unloadedContentEntryMessageIds;
    let useReducedMotion;
    let version;
    const f102425 = () => {
      const items = [LocalInteractionComponentStateStore.getInteractionComponentStates(), LocalInteractionComponentStateStore.getInteractionComponentStateVersion()];
      return items;
    };
    ref = ref.ref;
    const merged = Object.assign(ref, Object.assign({ ref: 0 }));
    let id;
    let stateFromStores2;
    let stateFromStores9;
    let closure_7;
    let channelSummariesExperiment;
    let items74;
    let stateFromStoresArray9;
    let channel = merged.channel;
    let tmp2 = channel;
    let tmp3 = id;
    let obj = channel(id[61]);
    let items = [MessageStore];
    const items1 = [channel.id];
    const stateFromStores = obj.useStateFromStores(items, () => MessageStore.getMessages(channel.id), items1);
    id = channel.id;
    const guildId = channel.getGuildId();
    const items2 = [GuildStore];
    let tmp5 = GuildStore;
    const obj2 = channel(id[61]);
    const stateFromStores1 = obj2.useStateFromStores(items2, () => GuildStore.getGuild(guildId));
    let systemChannelFlags;
    if (stateFromStores1 != null) {
      systemChannelFlags = stateFromStores1.systemChannelFlags;
    }
    const items3 = [AuthenticationStore];
    const tmp2Result = tmp2(tmp3[61]);
    stateFromStores2 = tmp2Result.useStateFromStores(items3, () => id.getId(), []);
    const InlineAttachmentMedia = tmp2(tmp3[66]).InlineAttachmentMedia;
    const setting = InlineAttachmentMedia.useSetting();
    const InlineEmbedMedia = tmp2(tmp3[66]).InlineEmbedMedia;
    const setting1 = InlineEmbedMedia.useSetting();
    const RenderEmbeds = tmp2(tmp3[66]).RenderEmbeds;
    const setting2 = RenderEmbeds.useSetting();
    const RenderReactions = tmp2(tmp3[66]).RenderReactions;
    const setting3 = RenderReactions.useSetting();
    const DeveloperMode = tmp2(tmp3[66]).DeveloperMode;
    const setting4 = DeveloperMode.useSetting();
    const AnimateEmoji = tmp2(tmp3[66]).AnimateEmoji;
    const setting5 = AnimateEmoji.useSetting();
    const AnimateStickers = tmp2(tmp3[66]).AnimateStickers;
    const setting6 = AnimateStickers.useSetting();
    const GifAutoPlay = tmp2(tmp3[66]).GifAutoPlay;
    const setting7 = GifAutoPlay.useSetting();
    const TimestampHourCycle = tmp2(tmp3[66]).TimestampHourCycle;
    const setting8 = TimestampHourCycle.useSetting();
    const items4 = [ThemeStore];
    const tmp2Result83 = tmp2(tmp3[61]);
    const stateFromStores3 = tmp2Result83.useStateFromStores(items4, () => theme.theme, []);
    const items5 = [stateFromStores];
    const tmp2Result84 = tmp2(tmp3[67]);
    const isMessageSwipeActionsEnabled = tmp2Result84.useIsMessageSwipeActionsEnabled();
    const memo = stateFromStores1.useMemo(() => {
      const obj = {};
      const item = stateFromStores.forEach((author) => {
        const tmp = null != author.author && null != author.activity;
        if (tmp) {
          obj[author.author.id] = null;
        }
      });
      return obj;
    }, items5);
    const items6 = [PresenceStore];
    const items7 = [memo];
    const linkedLobby = channel.linkedLobby;
    let application_id;
    const tmp2Result85 = tmp2(tmp3[61]);
    const stateFromStoresObject = tmp2Result85.useStateFromStoresObject(items6, () => {
      let primaryActivity;
      const obj = stateFromStores(id[62]);
      return obj.mapValues(memo, (arg0, arg1) => primaryActivity.getPrimaryActivity(arg1));
    }, items7);
    const tmp21 = PresenceStore;
    if (linkedLobby != null) {
      application_id = linkedLobby.application_id;
    }
    const items8 = [stateFromStores, application_id];
    const memo1 = obj6.useMemo(() => {
      set = new Set();
      const item = stateFromStores.forEach((applicationId) => {
        const tmp = null != applicationId.applicationId && null == applicationId.application;
        if (tmp) {
          set.add(applicationId.applicationId);
        }
      });
      if (null != application_id) {
        set.add(tmp2);
      }
      return Array.from(set);
    }, items8);
    let closure_3 = obj6.useRef([]);
    const items9 = [memo1];
    const effect = obj6.useEffect(() => {
      const obj = channel(id[63]);
      const tmp = channel;
      const tmp4 = ref;
      if (!obj.areArraysShallowEqual(memo1, ref.current)) {
        const fetchApplications = stateFromStores(id[64]).fetchApplications;
        stateFromStores(id[64]);
        const arr = stateFromStores(id[62])(memo1);
        const found = arr.filter(tmp(tmp2[65]).isNotNullish);
        const iter = found.uniq();
        const applications = fetchApplications(iter.value(), false);
        tmp4.current = memo1;
      }
    }, items9);
    [tmp29, r10132] = guildId(stateFromStores(tmp3[68])(stateFromStores, channel), 2);
    guildId(stateFromStores(tmp3[68])(stateFromStores, channel), 2);
    const items10 = [InviteStore];
    const tmp2Result86 = tmp2(tmp3[61]);
    const stateFromStores4 = tmp2Result86.useStateFromStores(items10, () => InviteStore.getInvites(), []);
    const tmp2Result87 = tmp2(tmp3[69]);
    const fetchVoiceChannelInviteStartTimes = tmp2Result87.useFetchVoiceChannelInviteStartTimes(stateFromStores4);
    const items11 = [ApplicationDirectoryApplicationsStore];
    const tmp2Result88 = tmp2(tmp3[61]);
    const stateFromStoresObject1 = tmp2Result88.useStateFromStoresObject(items11, () => {
      const obj = { appDirectoryEmbedApplications: ApplicationDirectoryApplicationsStore.getApplications(), invalidAppDirectoryEmbedApplicationIds: ApplicationDirectoryApplicationsStore.getInvalidApplicationIds(), appDirectoryEmbedApplicationFetchStates: ApplicationDirectoryApplicationsStore.getApplicationFetchStates() };
      return obj;
    }, []);
    ({ appDirectoryEmbedApplications, invalidAppDirectoryEmbedApplicationIds, appDirectoryEmbedApplicationFetchStates } = stateFromStoresObject1);
    const items12 = [channelSummariesExperiment];
    const tmp2Result89 = tmp2(tmp3[61]);
    const stateFromStoresArray = tmp2Result89.useStateFromStoresArray(items12, () => channelSummariesExperiment.getFetchingOrFailedFetchingIds());
    const items13 = [closure_7];
    const tmp2Result90 = tmp2(tmp3[61]);
    const stateFromStoresArray1 = tmp2Result90.useStateFromStoresArray(items13, () => closure_7.getFetchingIds());
    const items14 = [SKUStore];
    const tmp2Result91 = tmp2(tmp3[61]);
    const stateFromStoresArray2 = tmp2Result91.useStateFromStoresArray(items14, () => fetchingSkuIds.getFetchingSkuIds());
    const items15 = [stateFromStores9];
    const items16 = [id];
    const tmp2Result92 = tmp2(tmp3[61]);
    const stateFromStoresArray3 = tmp2Result92.useStateFromStoresArray(items15, () => {
      const embeddedActivitiesForChannel = EmbeddedActivitiesStore.getEmbeddedActivitiesForChannel(id);
      const mapped = embeddedActivitiesForChannel.map((launchId) => launchId.launchId);
      return mapped.filter(GlobalUtils.isNotNullish);
    }, items16);
    const items17 = [stateFromStores9, tmp21];
    const tmp2Result93 = tmp2(tmp3[61]);
    const stateFromStoresArray4 = tmp2Result93.useStateFromStoresArray(items17, () => {
      const items = [];
      const embeddedActivitiesForChannel = EmbeddedActivitiesStore.getEmbeddedActivitiesForChannel(id);
      function _loop(iter) {
        let closure_0 = iter;
        const userIds = iter.userIds;
        iter = userIds.values();
        const value = iter.next().value;
        let findActivityResult;
        if (null != value) {
          findActivityResult = closure_2_51.findActivity(value, (application_id) => application_id.application_id === applicationId.applicationId);
        }
        let details;
        if (findActivityResult != null) {
          details = findActivityResult.details;
        }
        if (null != details) {
          const _HermesInternal = HermesInternal;
          items.push("" + iter.launchId + ":" + findActivityResult.details);
        }
      }
      let iter = embeddedActivitiesForChannel[Symbol.iterator]();
      while (iter !== undefined) {
        let _loopResult = _loop(iter.next());
        continue;
      }
      return items;
    });
    const items18 = [stateFromStores9];
    const tmp2Result94 = tmp2(tmp3[61]);
    const stateFromStoresArray5 = tmp2Result94.useStateFromStoresArray(items18, () => {
      set = new Set();
      const embeddedActivitiesByChannel = stateFromStores9.getEmbeddedActivitiesByChannel();
      let item = embeddedActivitiesByChannel.forEach((arr, index) => {
        let closure_0 = index;
        let item = arr.forEach((userIds) => {
          userIds = userIds.userIds;
          const item = userIds.forEach((item) => {
            set.add("" + closure_1_0 + ":" + item);
          });
        });
      });
      return Array.from(set);
    });
    const items19 = [stateFromStores9];
    const tmp2Result95 = tmp2(tmp3[61]);
    const stateFromStoresArray6 = tmp2Result95.useStateFromStoresArray(items19, () => {
      let tmp6;
      const launchStates = stateFromStores9.getLaunchStates();
      const items = [];
      const tmp2 = launchStates[Symbol.iterator]();
      while (tmp2 !== undefined) {
        let tmp5 = guildId(tmp3, 2);
        [r10016, tmp6] = tmp5;
        let tmp7 = tmp6;
        let isLaunching = tmp6.isLaunching;
        if (isLaunching) {
          isLaunching = null != tmp7.componentId;
        }
        if (isLaunching) {
          isLaunching = tmp7.componentId.length > 0;
        }
        if (isLaunching) {
          let arr = items.push(tmp7.componentId);
        }
        continue;
      }
      return items;
    });
    const items20 = [MediaPostEmbedStore];
    const tmp2Result96 = tmp2(tmp3[61]);
    const stateFromStores5 = tmp2Result96.useStateFromStores(items20, () => mediaPostEmbeds.getMediaPostEmbeds());
    const items21 = [GuildTemplateStore];
    const tmp2Result97 = tmp2(tmp3[61]);
    const stateFromStores6 = tmp2Result97.useStateFromStores(items21, () => guildTemplates.getGuildTemplates(), []);
    const items22 = [GameOrganizationApplicationConfigStore];
    const tmp2Result98 = tmp2(tmp3[61]);
    const stateFromStores7 = tmp2Result98.useStateFromStores(items22, () => configs.getConfigs());
    const items23 = [GameOrganizationGameStore];
    const tmp2Result99 = tmp2(tmp3[61]);
    const stateFromStores8 = tmp2Result99.useStateFromStores(items23, () => games.getGames());
    const items24 = [GameOrganizationInviteStore];
    const tmp2Result100 = tmp2(tmp3[61]);
    stateFromStores9 = tmp2Result100.useStateFromStores(items24, () => GameOrganizationInviteStore.getInvites(), []);
    const items25 = [GameOrganizationInviteStore];
    const tmp2Result101 = tmp2(tmp3[61]);
    const stateFromStores10 = tmp2Result101.useStateFromStores(items25, () => GameOrganizationInviteStore.getPendingJoinFlowCodes(), []);
    const items26 = [tmp5];
    const items27 = [stateFromStores9];
    const tmp2Result102 = tmp2(tmp3[61]);
    const stateFromStoresArray7 = tmp2Result102.useStateFromStoresArray(items26, () => {
      const items = [];
      const values = stateFromStores9.values();
      const iter = values[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let tmp3 = nextResult;
        let tmp5 = nextResult.state === constants2.RESOLVED;
        if (tmp5) {
          tmp5 = null != GuildStore.getGuild(tmp3.guildId);
        }
        if (tmp5) {
          let arr = items.push(tmp3.guildId);
        }
        continue;
      }
      return items;
    }, items27);
    const items28 = [items74];
    const tmp48 = stateFromStores(tmp3[70])(stateFromStores, guildId, id);
    const tmp2Result103 = tmp2(tmp3[61]);
    const stateFromStores11 = tmp2Result103.useStateFromStores(items28, () => items74.getBuildOverrides(), []);
    const tmp2Result104 = tmp2(tmp3[71]);
    const codedLinksExperimentEmbeds = tmp2Result104.useCodedLinksExperimentEmbeds();
    const tmp2Result105 = tmp2(tmp3[72]);
    const quests1 = tmp2Result105.useQuests({ fetchPolicy: "cache-or-network", callerSource: "messages_native" });
    ({ quests, isFetchingCurrentQuests } = quests1);
    let found = stateFromStores.filter((type) => type.type === constants.PREMIUM_REFERRAL);
    let mapped = found.map((referralTrialOfferId) => referralTrialOfferId.referralTrialOfferId);
    closure_7 = mapped.filter(tmp2(tmp3[65]).isNotNullish);
    const items29 = [ReferralTrialStore];
    const tmp2Result106 = tmp2(tmp3[61]);
    const stateFromStoresArray8 = tmp2Result106.useStateFromStoresArray(items29, () => {
      const mapped = closure_7.map((item) => {
        relevantUserTrialOffer = relevantUserTrialOffer.getRelevantUserTrialOffer(item);
        id = undefined;
        if (relevantUserTrialOffer != null) {
          id = relevantUserTrialOffer.id;
        }
        return id;
      });
      return mapped.filter(GlobalUtils.isNotNullish);
    });
    const tmp2Result107 = tmp2(tmp3[73]);
    const trialOffer = tmp2Result107.useTrialOffer(closure_67);
    const items30 = [UserStore];
    const tmp2Result108 = tmp2(tmp3[61]);
    const stateFromStores12 = tmp2Result108.useStateFromStores(items30, () => {
      const obj = stateFromStores(id[74]);
      return obj.isPremiumExactly(authStore2.getCurrentUser(), TIER_2.TIER_2);
    });
    const items31 = [EditMessageStore];
    const items32 = [id];
    const tmp2Result109 = tmp2(tmp3[61]);
    const stateFromStores13 = tmp2Result109.useStateFromStores(items31, () => EditMessageStore.getEditingMessageId(id), items32);
    const items33 = [PendingReplyStore];
    const items34 = [id];
    const tmp2Result110 = tmp2(tmp3[61]);
    const stateFromStores14 = tmp2Result110.useStateFromStores(items33, () => {
      const pendingReply = PendingReplyStore.getPendingReply(id);
      id = undefined;
      if (pendingReply != null) {
        id = pendingReply.message.id;
      }
      return id;
    }, items34);
    const items35 = [ReadStateStore];
    const items36 = [id];
    const tmp2Result111 = tmp2(tmp3[61]);
    const stateFromStores15 = tmp2Result111.useStateFromStores(items35, () => ReadStateStore.getOldestUnreadMessageId(id), items36);
    const items37 = [GuildVerificationStore];
    const items38 = [guildId];
    const tmp2Result112 = tmp2(tmp3[61]);
    const stateFromStores16 = tmp2Result112.useStateFromStores(items37, () => {
      const canChatInGuildResult = null != guildId && GuildVerificationStore.canChatInGuild(tmp);
      return canChatInGuildResult;
    }, items38);
    const items39 = [PermissionStore];
    const items40 = [channel];
    const tmp2Result113 = tmp2(tmp3[61]);
    const stateFromStores17 = tmp2Result113.useStateFromStores(items39, () => PermissionStore.can(constants2.SEND_MESSAGES, channel), items40);
    const items41 = [VoiceStateStore];
    const items42 = [stateFromStores2];
    const tmp62 = stateFromStores(tmp3[75])(id);
    const tmp2Result114 = tmp2(tmp3[61]);
    const stateFromStores18 = tmp2Result114.useStateFromStores(items41, () => VoiceStateStore.getUserVoiceChannelId(internalBinaryWrite3, stateFromStores2), items42);
    const items43 = [RTCConnectionStore];
    const tmp2Result115 = tmp2(tmp3[61]);
    const stateFromStores19 = tmp2Result115.useStateFromStores(items43, () => channelId.getChannelId(), []);
    const items44 = [ReferencedMessageStore];
    const items45 = [channel];
    const tmp2Result116 = tmp2(tmp3[61]);
    const stateFromStores20 = tmp2Result116.useStateFromStores(items44, () => {
      const THREADS = constants.THREADS;
      let message = null;
      if (THREADS.has(channel.type)) {
        message = null;
        if (null != channel.parent_id) {
          const obj = { channel_id: null, message_id: null, guild_id: null };
          ({ parent_id: obj.channel_id, id: obj.message_id, guild_id: obj.guild_id } = channel);
          message = ReferencedMessageStore.getMessageByReference(obj).message;
        }
      }
      return message;
    }, items45);
    const items46 = [GiftCodeStore];
    const tmp2Result117 = tmp2(tmp3[61]);
    const stateFromStoresObject2 = tmp2Result117.useStateFromStoresObject(items46, () => {
      const obj = { resolvingGiftCodes: GiftCodeStore.getResolvingCodes(), resolvedGiftCodes: GiftCodeStore.getResolvedCodes(), acceptingGiftCodes: GiftCodeStore.getAcceptingCodes() };
      return obj;
    }, []);
    ({ resolvingGiftCodes, resolvedGiftCodes, acceptingGiftCodes } = stateFromStoresObject2);
    const items47 = [ChannelRTCStore];
    const items48 = [id];
    const tmp2Result118 = tmp2(tmp3[61]);
    const stateFromStores21 = tmp2Result118.useStateFromStores(items47, () => ChannelRTCStore.getParticipants(id).length, items48);
    const items49 = [UploadStore];
    const items50 = [id];
    const tmp2Result119 = tmp2(tmp3[61]);
    const stateFromStores22 = tmp2Result119.useStateFromStores(items49, () => UploadStore.getFiles(id), items50);
    const items51 = [ReferencedMessageStore];
    const items52 = [id];
    const tmp2Result120 = tmp2(tmp3[61]);
    const stateFromStores23 = tmp2Result120.useStateFromStores(items51, () => ReferencedMessageStore.getReplyIdsForChannel(id), items52);
    const items53 = [stateFromStores2];
    const tmp2Result121 = tmp2(tmp3[61]);
    const stateFromStoresObject3 = tmp2Result121.useStateFromStoresObject(items53, () => ({ useReducedMotion: stateFromStores2.useReducedMotion, roleStyle: stateFromStores2.roleStyle, officialMessageStyle: stateFromStores2.officialMessageStyle, saturation: stateFromStores2.saturation, displayNameStylesEnabled: stateFromStores2.displayNameStylesEnabled }), []);
    ({ useReducedMotion, roleStyle, officialMessageStyle, saturation, displayNameStylesEnabled } = stateFromStoresObject3);
    const items54 = [ThreadMessageStore];
    const items55 = [id];
    const tmp2Result122 = tmp2(tmp3[61]);
    const stateFromStores24 = tmp2Result122.useStateFromStores(items54, () => ThreadMessageStore.getChannelThreadsVersion(id), items55);
    const items56 = [InteractionStore];
    const tmp2Result123 = tmp2(tmp3[61]);
    const stateFromStoresObject4 = tmp2Result123.useStateFromStoresObject(items56, () => messageInteractionStates.getMessageInteractionStates());
    const items57 = [LocalInteractionComponentStateStore];
    const tmp2Result124 = tmp2(tmp3[61]);
    [tmp75, tmp76] = guildId(tmp2Result124.useStateFromStores(items57, f102425, [], tmp2(tmp3[76]).isVersionEqual), 2);
    guildId(tmp2Result124.useStateFromStores(items57, f102425, [], tmp2(tmp3[76]).isVersionEqual), 2);
    const items58 = [ExperimentStore];
    const tmp2Result125 = tmp2(tmp3[61]);
    let stateFromStores25 = tmp2Result125.useStateFromStores(items58, () => hasLoadedExperiments.hasLoadedExperiments);
    const LinearSyntaxHighlightingExperiment = tmp2(tmp3[77]).LinearSyntaxHighlightingExperiment;
    const config = LinearSyntaxHighlightingExperiment.useConfig({ location: "messages_renderer" }, { autoTrackExposure: false });
    const tmp2Result126 = tmp2(tmp3[78]);
    const mobileGrammarsLoaded = tmp2Result126.useMobileGrammarsLoaded();
    const tmp2Result127 = tmp2(tmp3[78]);
    const linearHighlightState = tmp2Result127.getLinearHighlightState(config.enabled, mobileGrammarsLoaded);
    const tmp2Result128 = tmp2(tmp3[79]);
    const isSpamMessageRequest = tmp2Result128.useIsSpamMessageRequest(channel.id);
    let tmp83 = null != stateFromStores;
    const tmp2Result129 = tmp2(tmp3[80]);
    const isMessageRequest = tmp2Result129.useIsMessageRequest(channel.id);
    const tmp27 = guildId;
    const tmp30 = InviteStore;
    const tmp60 = PermissionStore;
    const tmp63 = VoiceStateStore;
    if (tmp83) {
      tmp83 = stateFromStores.ready || stateFromStores.cached;
    }
    const items59 = [GuildScheduledEventStore];
    const tmp85 = null != stateFromStores && stateFromStores.cached;
    const tmp86 = null != stateFromStores && stateFromStores.ready && !stateFromStores.loadingMore;
    const tmp2Result130 = tmp2(tmp3[61]);
    const stateFromStores26 = tmp2Result130.useStateFromStores(items59, () => rsvpVersion.getRsvpVersion());
    const items60 = [GuildAutomodMessageStore];
    const tmp2Result131 = tmp2(tmp3[61]);
    const stateFromStores27 = tmp2Result131.useStateFromStores(items60, () => messagesVersion.getMessagesVersion());
    const items61 = [GuildMemberStore];
    const tmp2Result132 = tmp2(tmp3[61]);
    const stateFromStores28 = tmp2Result132.useStateFromStores(items61, () => communicationDisabledVersion.getCommunicationDisabledVersion());
    const items62 = [GuildMemberStore];
    const items63 = [guildId, stateFromStores];
    const tmp2Result133 = tmp2(tmp3[61]);
    const stateFromStoresObject5 = tmp2Result133.useStateFromStoresObject(items62, () => {
      if (null != guildId) {
        const arr = stateFromStores;
        if (null != stateFromStores) {
          let obj = {};
          const item = arr.forEach((item) => {
            obj = messages_MessagesUtils;
            const messageAuthorMemberUserIds = obj.getMessageAuthorMemberUserIds(item);
            const iter = messageAuthorMemberUserIds[Symbol.iterator]();
            const nextResult = iter.next();
            while (iter !== undefined) {
              let tmp3 = nextResult;
              let member = GuildMemberStore.getMember(guildId, nextResult);
              if (null != member) {
                obj[tmp3] = tmp7;
              }
              continue;
            }
          });
          return obj;
        }
      }
      return {};
    }, items63);
    const items64 = [tmp60];
    const tmp2Result134 = tmp2(tmp3[61]);
    const stateFromStores29 = tmp2Result134.useStateFromStores(items64, () => PermissionStore.can(constants2.MODERATE_MEMBERS, stateFromStores1));
    let id1;
    const useCurrentUserCommunicationDisabled = tmp2(tmp3[82]).useCurrentUserCommunicationDisabled;
    tmp2(tmp3[82]);
    if (stateFromStores1 != null) {
      id1 = stateFromStores1.id;
    }
    const items65 = [LocaleStore];
    const tmp94 = tmp27(useCurrentUserCommunicationDisabled(id1), 2)[1];
    const tmp2Result136 = tmp2(tmp3[61]);
    const stateFromStores30 = tmp2Result136.useStateFromStores(items65, () => locale.locale);
    const tmp2Result137 = tmp2(tmp3[83]);
    const isPaymentsBlocked = tmp2Result137.useIsPaymentsBlocked();
    const items66 = [JoinedThreadsStore];
    const tmp2Result138 = tmp2(tmp3[61]);
    const stateFromStores31 = tmp2Result138.useStateFromStores(items66, () => {
      const hasJoinedResult = channel.isForumPost() && JoinedThreadsStore.hasJoined(id);
      return hasJoinedResult;
    });
    const items67 = [MediaPostSharePromptStore];
    const tmp2Result139 = tmp2(tmp3[61]);
    const stateFromStores32 = tmp2Result139.useStateFromStores(items67, () => MediaPostSharePromptStore.shouldDisplayPrompt(id));
    const items68 = [PushFeedbackStore];
    const tmp2Result140 = tmp2(tmp3[61]);
    const stateFromStores33 = tmp2Result140.useStateFromStores(items68, () => eligible.isEligible());
    const items69 = [stateFromStoresArray9];
    const tmp2Result141 = tmp2(tmp3[61]);
    const stateFromStores34 = tmp2Result141.useStateFromStores(items69, () => stateFromStoresArray9.getLazyCacheStatus());
    const tmp2Result142 = tmp2(tmp3[84]);
    const messageJumpAndroidKeyboardHeight = tmp2Result142.useMessageJumpAndroidKeyboardHeight();
    const tmp102 = stateFromStores(tmp3[85])();
    const tmp2Result143 = tmp2(tmp3[86]);
    channelSummariesExperiment = tmp2Result143.useChannelSummariesExperiment(channel);
    const items70 = [SummaryStore];
    const items71 = [channelSummariesExperiment, channel.id];
    const tmp2Result144 = tmp2(tmp3[61]);
    const stateFromStores35 = tmp2Result144.useStateFromStores(items70, () => {
      let selectedSummaryResult = null;
      if (channelSummariesExperiment) {
        selectedSummaryResult = SummaryStore.selectedSummary(channel.id);
      }
      return selectedSummaryResult;
    }, items71);
    const items72 = [channel.id, , , , ];
    ({ hasMoreAfter: arr76[1], hasMoreBefore: arr76[2], length: arr76[3], ready: arr76[4] } = stateFromStores);
    const tmp105 = stateFromStores(tmp3[87])(channel.id);
    const effect1 = obj6.useEffect(() => {
      const ready = stateFromStores.ready;
      let hasMoreAfter = !ready;
      if (ready) {
        hasMoreAfter = 0 !== arr.length;
      }
      if (!hasMoreAfter) {
        hasMoreAfter = arr.hasMoreBefore;
      }
      if (!hasMoreAfter) {
        hasMoreAfter = arr.hasMoreAfter;
      }
      if (!hasMoreAfter) {
        const _Date = Date;
        const obj = DimensionActionCreatorsDefault;
        const result = obj.updateChannelDimensions(channel.id, Date.now(), 1, 1, 0);
      }
    }, items72);
    const tmp2Result145 = tmp2(tmp3[89]);
    const shouldTrackAnnouncementMessageViews = tmp2Result145.useShouldTrackAnnouncementMessageViews({ guild: stateFromStores1, channel, messages: stateFromStores, isMessagesReady: tmp83 });
    const tmp2Result146 = tmp2(tmp3[89]);
    const shouldTrackRichPresenceInviteEmbedViews = tmp2Result146.useShouldTrackRichPresenceInviteEmbedViews({ messages: stateFromStores, isMessagesReady: tmp83 });
    const tmp2Result147 = tmp2(tmp3[89]);
    const shouldTrackOfficialMessageViews = tmp2Result147.useShouldTrackOfficialMessageViews({ guild: stateFromStores1, messages: stateFromStores, isMessagesReady: tmp83 });
    const tmp2Result148 = tmp2(tmp3[89]);
    const shouldTrackVoiceInviteEmbedViews = tmp2Result148.useShouldTrackVoiceInviteEmbedViews({ messages: stateFromStores, isMessagesReady: tmp83 });
    const tmp2Result149 = tmp2(tmp3[90]);
    const shouldDisplaySpoilerObscurity = tmp2Result149.useShouldDisplaySpoilerObscurity(channel);
    const items73 = [id, guildId];
    const tmp2Result150 = tmp2(tmp3[91]);
    const isAgeVerified = tmp2Result150.useIsAgeVerified();
    const effect2 = obj6.useEffect(() => {
      let obj = stateFromStores(id[92]);
      obj.handleChannelSelect();
      return () => {
        const obj = stateFromStores(id[92]);
        obj.handleChannelSelect();
      };
    }, items73);
    const tmp2Result151 = tmp2(tmp3[93]);
    const shouldDisableInteractiveComponents = tmp2Result151.useShouldDisableInteractiveComponents(channel.id);
    items74 = [];
    const tmp115 = closure_30(channel.id);
    let item = stateFromStores.forEach((messageReference) => {
      messageReference = messageReference.messageReference;
      let message_id;
      if (messageReference != null) {
        message_id = messageReference.message_id;
      }
      if (null != message_id) {
        items74.push(message_id);
      }
    });
    const items75 = [ExplicitMediaStore];
    const items76 = [id];
    const tmp117 = closure_31(items74);
    const tmp2Result152 = tmp2(tmp3[61]);
    const stateFromStores36 = tmp2Result152.useStateFromStores(items75, () => ExplicitMediaStore.getChannelFpInfo(id), items76);
    const items77 = [FamilyCenterPendingConnectionStore];
    const tmp2Result153 = tmp2(tmp3[61]);
    const stateFromStores37 = tmp2Result153.useStateFromStores(items77, () => pendingConnection.getPendingConnection());
    const tmp120 = stateFromStores(tmp3[94])();
    ({ unloadedContentEntryMessageIds, unloadableContentEntryMessageIds } = stateFromStores(tmp3[95])(stateFromStores));
    stateFromStores(tmp3[95])(stateFromStores);
    const items78 = [UserStore];
    const tmp2Result154 = tmp2(tmp3[61]);
    const stateFromStores38 = tmp2Result154.useStateFromStores(items78, () => {
      const currentUser = authStore2.getCurrentUser();
      let flag;
      if (currentUser != null) {
        flag = currentUser.isStaff();
      }
      if (flag == null) {
        flag = false;
      }
      return flag;
    });
    const items79 = [BasicGuildStore];
    const tmp2Result155 = tmp2(tmp3[61]);
    const stateFromStores39 = tmp2Result155.useStateFromStores(items79, () => version.getVersion());
    const tmp2Result156 = tmp2(tmp3[96]);
    const colorStore = tmp2Result156.useColorStore((palette) => Object.keys(palette.palette).length);
    const items80 = [EmojiStore];
    const tmp2Result157 = tmp2(tmp3[61]);
    const stateFromStores40 = tmp2Result157.useStateFromStores(items80, () => EmojiStore.getGuildEmoji(guildId));
    const items81 = [tmp63];
    const items82 = [guildId];
    const tmp2Result158 = tmp2(tmp3[61]);
    const stateFromStores41 = tmp2Result158.useStateFromStores(items81, () => {
      if (null == guildId) {
        return null;
      } else {
        const voiceStates = VoiceStateStore.getVoiceStates(tmp);
        const obj = messages_MessagesUtils;
        return obj.getVoiceStateChannelSummaryFromVoiceStates(voiceStates);
      }
    }, items82);
    const items83 = [SortedVoiceStateStore, VoiceChannelStartTimeStore, tmp30, ChannelStore];
    const tmp2Result159 = tmp2(tmp3[61]);
    const stateFromStoresObject6 = tmp2Result159.useStateFromStoresObject(items83, () => {
      const obj = {};
      invites = InviteStore.getInvites();
      const values = invites.values();
      const iter = values[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let tmp3 = nextResult;
        channel = nextResult.channel;
        let id1;
        if (channel != null) {
          id1 = channel.id;
        }
        if (null != id1) {
          let obj4 = channel(id[97]);
          if (obj4.isVoiceChannelInvite(tmp3)) {
            id = tmp3.channel.id;
            let guild = tmp3.guild;
            let id2;
            if (guild != null) {
              id2 = guild.id;
            }
            voiceStatesForChannelAlt = voiceStatesForChannelAlt.getVoiceStatesForChannelAlt(id, id2);
            let mapped = voiceStatesForChannelAlt.map((voiceState) => {
              let str = "";
              if (voiceState.voiceState.selfStream) {
                str = "*";
              }
              return "" + str + voiceState.user.id;
            });
            let joined = mapped.join(",");
            let str = startTime.getStartTime(channel.getChannel(id));
            if (str == null) {
              str = "";
            }
            let _HermesInternal = HermesInternal;
            obj[id] = "" + joined + ":" + str;
          }
        }
        continue;
      }
      return obj;
    });
    const items84 = [SessionsStore];
    const tmp2Result160 = tmp2(tmp3[61]);
    stateFromStoresArray9 = tmp2Result160.useStateFromStoresArray(items84, () => {
      const items = [...closure_1_54.getRemoteActivities(), ...closure_1_54.getHiddenActivities()];
      return items.filter(channel(id[65]).isNotNullish);
    });
    const items85 = [ActivityLauncherStore];
    const tmp2Result161 = tmp2(tmp3[61]);
    const stateFromStoresObject7 = tmp2Result161.useStateFromStoresObject(items85, () => stateFromStoresArray9.reduce((acc, application_id) => {
      if (null == application_id.application_id) {
        return acc;
      } else {
        state = state.getState(application_id.application_id, constants.JOIN);
        if (null != state) {
          acc[application_id.application_id] = state;
        }
        return acc;
      }
    }, {}));
    const items86 = [AuthorizedAppsStore];
    const tmp2Result162 = tmp2(tmp3[61]);
    const stateFromStoresArray10 = tmp2Result162.useStateFromStoresArray(items86, () => {
      const items = [authStore.getNewestTokens(), authStore.getApplicationFetchStateVersion()];
      return items;
    }, []);
    const items87 = [UserStore];
    const tmp2Result163 = tmp2(tmp3[61]);
    const stateFromStores42 = tmp2Result163.useStateFromStores(items87, () => {
      const currentUser = authStore2.getCurrentUser();
      let displayNameStyles;
      if (currentUser != null) {
        displayNameStyles = currentUser.displayNameStyles;
      }
      return displayNameStyles;
    });
    const tmp2Result164 = tmp2(tmp3[98]);
    const socialLayerStorefrontEmbedData = tmp2Result164.useSocialLayerStorefrontEmbedData(stateFromStores);
    const obj3 = { profile: tmp2(tmp3[100]).Profiles.Messages, children: items88 };
    const tmp133 = stateFromStores(tmp3[99])(stateFromStores);
    const tmp26Result = stateFromStores(tmp3[100]);
    let isThreadResult = channel.isThread();
    const tmp134 = closure_70;
    if (isThreadResult) {
      isThreadResult = closure_69(tmp26(tmp3[101]), { absolute: true });
    }
    items88 = [isThreadResult, ];
    let obj4 = { ref, theme: stateFromStores3, saturation, isStaff: stateFromStores38, animateEmoji: setting5, animateStickers: setting6, containerWidth: tmp120, gifAutoPlay: setting7, timestampHourCycle: setting8, inlineAttachmentMedia: setting, inlineEmbedMedia: setting1, renderEmbeds: setting2, renderReactions: setting3, developerMode: setting4, roleStyle, officialMessageStyle, guildId, currentUserId: stateFromStores2, channelId: id, isMessagesReady: tmp83, isMessagesCached: tmp85, isMessagesAckable: tmp86, isMessageRequest, isSpamMessageRequest, messageAuthorActivities: stateFromStoresObject, invites: stateFromStores4, appDirectoryEmbedApplications, invalidAppDirectoryEmbedApplicationIds, invalidApplicationIds: stateFromStoresArray, applicationAssetFetchingIds: stateFromStoresArray1, messages: stateFromStores, messagesWithActivitiesLaunching: stateFromStoresArray6, activityInstanceIds: stateFromStoresArray3, activityParticipants: stateFromStoresArray5, activityInstancePresenceDetails: stateFromStoresArray4, appDirectoryEmbedApplicationFetchStates, mediaPostPreviewEmbeds: stateFromStores5, guildTemplates: stateFromStores6, gameOrganizationInvites: stateFromStores9, gameOrganizationApplicationConfigs: stateFromStores7, gameOrganizationGames: stateFromStores8, joinedGameOrganizationGuildIds: stateFromStoresArray7, pendingGameOrganizationJoinFlowCodes: stateFromStores10, userProfileEmbedUsers: tmp48, buildOverrides: stateFromStores11, fetchingSkuIds: stateFromStoresArray2, socialLayerStorefrontEmbedData, conjureProjectLinkEmbeds: tmp133, experimentEmbeds: codedLinksExperimentEmbeds, quests, isFetchingCurrentQuests, editingMessageId: stateFromStores13, replyingMessageId: stateFromStores14, oldestUnreadMessageId: stateFromStores15, canChat: stateFromStores16, canSendMessages: stateFromStores17, isCallActive: tmp62, voiceStatePrivateChannelId: stateFromStores18, currentClientVoiceChannelId: stateFromStores19, voiceStateChannelIdSummaryForGuild: stateFromStores41, resolvingGiftCodes, resolvedGiftCodes, acceptingGiftCodes, participantsLength: stateFromStores21, uploads: stateFromStores22, repliedIds: stateFromStores23, useReducedMotion, displayNameStylesEnabled, syntaxHighlighting: linearHighlightState, channelThreadsVersion: stateFromStores24, rsvpVersion: stateFromStores26, failedMessagesVersion: stateFromStores27, communicationDisabledVersion: stateFromStores28, messageAuthorMembers: stateFromStoresObject5, forwardGuildsVersion: stateFromStores39, interactionStates: stateFromStoresObject4, interactionComponentStates: tmp75, interactionComponentStatesVersion: tmp76, hasLoadedExperiments: stateFromStores25, guildSystemChannelFlags: systemChannelFlags, currentUserCommunicationDisabled: tmp94, renderCommunicationDisabled: stateFromStores29, userSettingsLocale: stateFromStores30, paymentsBlocked: isPaymentsBlocked, isFollowingForumPost: stateFromStores31, showMediaPostSharePrompt: stateFromStores32, showPushFeedback: stateFromStores33, cacheStoreLoaded: "initializing" !== stateFromStores34, androidKeyboardHeight: messageJumpAndroidKeyboardHeight, selectedSummary: stateFromStores35, selectedConversation: tmp105, keyboardType: tmp102, shouldTrackAnnouncementMessageViews, shouldTrackRichPresenceInviteEmbedViews, shouldTrackOfficialMessageViews, shouldTrackVoiceInviteEmbedViews, shouldObscureSpoiler: shouldDisplaySpoilerObscurity, shouldDisableInteractiveComponents, channelPolls: tmp115, messageReferencePolls: tmp117, explicitMediaFalsePositiveInfo: stateFromStores36, familyCenterPendingConnection: stateFromStores37, threadStartingReferenceMessage: stateFromStores20, unloadedContentEntryMessageIds, unloadableContentEntryMessageIds, resolvedReferralTrialOfferIds: stateFromStoresArray8, referralTrialOfferId: id2, isPremiumTier2User: stateFromStores12, activityInviteMessageIds: tmp29, guildInviteColorsFetched: colorStore, isAgeVerified, guildEmojis: stateFromStores40, enableSwipeActions: isMessageSwipeActionsEnabled, selfActivities: stateFromStoresArray9, activityLaunchJoinStates: stateFromStoresObject7, authorizedAppsTokens: stateFromStoresArray10, currentUserDisplayNameStyles: stateFromStores42, voiceInviteDataByChannelId: stateFromStoresObject6, officialMessageColor };
    const tmp138 = closure_69;
    const tmp26Result2 = stateFromStores(tmp3[102]);
    if (stateFromStores25) {
      stateFromStores25 = tmp83;
    }
    id2 = undefined;
    if (trialOffer != null) {
      id2 = trialOffer.id;
    }
    officialMessageColor = undefined;
    if (stateFromStores1 != null) {
      officialMessageColor = stateFromStores1.officialMessageColor;
    }
    const merged1 = Object.assign(merged);
    items88[1] = tmp138(tmp26Result2, obj4);
    return tmp134(tmp26Result, obj3);
  }
}
({ useChannelPollInteractions: closure_30, useMessagePollInteractions: closure_31 } = PollsInteractionStore);
({ ActivityActionTypes: closure_61, ChannelTypesSets: closure_62, ME: closure_63, MessageTypes: closure_64, Permissions: closure_65 } = Constants);
let closure_66 = GameOrganizationInviteConstants.GameOrganizationInviteStates;
({ PREMIUM_TIER_2_REFERRAL_TRIAL_ID: closure_67, PremiumTypes: closure_68 } = PremiumConstants);
({ jsx: closure_69, jsxs: closure_70 } = Fragment);
MessagesConnected.displayName = "MessagesConnected";
let result = size.fileFinishedImporting("modules/messages/native/Messages.tsx");

export default MessagesConnected;
