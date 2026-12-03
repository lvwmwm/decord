// Module ID: 11576
// Function ID: 11577
// Name: Messages
// Dependencies: [32, 19, 5155, 5002, 7703, 2168, 11577, 9649, 5348, 11578, 6026, 5570, 8554, 11332, 7571, 8360, 8314, 5782, 5974, 8571, 8328, 11579, 8329, 7511, 11580, 11581, 5967, 11582, 11583, 8331, 11443, 5088, 8182, 2192, 1192, 502, 5003, 11584, 11585, 5066, 5025, 5984, 5770, 6076, 5086, 5537, 5364, 5347, 5359, 8336, 1388, 5360, 6535, 11613, 5365, 1071, 11333, 1390, 21, 504, 12, 558, 7570, 1256, 4979, 11614, 11621, 11625, 11628, 11632, 9623, 5964, 2177, 8387, 5999, 11469, 11470, 11284, 8381, 10036, 11636, 5739, 11445, 11637, 11639, 11331, 8814, 5798, 11337, 8570, 11640, 11644, 8589, 5781, 11645, 11651, 11658, 10392, 11659, 2]

// Module 11576 (Messages)
import GlobalUtils from "GlobalUtils" /* 1256 */;
import messages_MessagesUtils from "messages/MessagesUtils" /* 11284 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11333 */;
import DimensionActionCreatorsDefault from "DimensionActionCreators" /* 11639 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5155 */;
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5002 */;
import ApplicationAssetsStore from "ApplicationAssetsStore" /* 7703 */;
import ApplicationStore from "ApplicationStore" /* 2168 */;
import BuildOverrideStore from "BuildOverrideStore" /* 11577 */;
import CacheStore from "CacheStore" /* 9649 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5348 */;
import VoiceChannelStartTimeStore from "VoiceChannelStartTimeStore" /* 11578 */;
import EmojiStore from "EmojiStore" /* 6026 */;
import ExperimentStore from "ExperimentStore" /* 5570 */;
import ExplicitMediaStore from "ExplicitMediaStore" /* 8554 */;
import GameOrganizationInviteStore from "GameOrganizationInviteStore" /* 11332 */;
import ApplicationDirectoryApplicationsStore from "ApplicationDirectoryApplicationsStore" /* 7571 */;
import BasicGuildStore from "BasicGuildStore" /* 8360 */;
import GuildAutomodMessageStore from "GuildAutomodMessageStore" /* 8314 */;
import GuildScheduledEventStore from "GuildScheduledEventStore" /* 5782 */;
import GuildTemplateStore from "GuildTemplateStore" /* 5974 */;
import LocalInteractionComponentStateStore from "LocalInteractionComponentStateStore" /* 8571 */;
import InteractionStore from "InteractionStore" /* 8328 */;
import MediaPostEmbedStore from "MediaPostEmbedStore" /* 11579 */;
import MediaPostSharePromptStore from "MediaPostSharePromptStore" /* 8329 */;
import AuthorizedAppsStore from "AuthorizedAppsStore" /* 7511 */;
import FamilyCenterPendingConnectionStore from "FamilyCenterPendingConnectionStore" /* 11580 */;
import PollsInteractionStore from "PollsInteractionStore" /* 11581 */;
import ReferralTrialStore from "ReferralTrialStore" /* 5967 */;
import PushFeedbackStore from "PushFeedbackStore" /* 11582 */;
import PendingReplyStore from "PendingReplyStore" /* 11583 */;
import ReferencedMessageStore from "ReferencedMessageStore" /* 8331 */;
import SummaryStore from "SummaryStore" /* 11443 */;
import JoinedThreadsStore from "JoinedThreadsStore" /* 5088 */;
import ThreadMessageStore from "ThreadMessageStore" /* 8182 */;
import LocaleStore from "LocaleStore" /* 2192 */;
import ThemeStore from "ThemeStore" /* 1192 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ChannelStore from "ChannelStore" /* 5003 */;
import EditMessageStore from "EditMessageStore" /* 11584 */;
import GiftCodeStore from "GiftCodeStore" /* 11585 */;
import GuildMemberStore from "GuildMemberStore" /* 5066 */;
import GuildStore from "GuildStore" /* 5025 */;
import GuildVerificationStore from "GuildVerificationStore" /* 5984 */;
import InviteStore from "InviteStore" /* 5770 */;
import MessageStore from "MessageStore" /* 6076 */;
import PermissionStore from "PermissionStore" /* 5086 */;
import PresenceStore from "PresenceStore" /* 5537 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5364 */;
import ReadStateStore from "ReadStateStore" /* 5347 */;
import SessionsStore from "SessionsStore" /* 5359 */;
import UploadStore from "UploadStore" /* 8336 */;
import UserStore from "UserStore" /* 1388 */;
import VoiceStateStore from "VoiceStateStore" /* 5360 */;
import SKUStore from "SKUStore" /* 6535 */;
import ActivityLauncherStore from "ActivityLauncherStore" /* 11613 */;
import SortedVoiceStateStore from "SortedVoiceStateStore" /* 5365 */;
import Constants from "Constants" /* 1071 */;
import PremiumConstants from "PremiumConstants" /* 1390 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

let invites, messageReference, relevantUserTrialOffer, set, state, voiceStatesForChannelAlt;

let closure_28;
let closure_29;
let closure_59;
let closure_60;
let closure_61;
let closure_62;
let closure_63;
let closure_65;
let closure_66;
let closure_67;
let closure_68;
class MessagesConnected {
  constructor(ref) {
    let TIER_2;
    let acceptingGiftCodes;
    let appDirectoryEmbedApplicationFetchStates;
    let appDirectoryEmbedApplications;
    let channelId;
    let communicationDisabledVersion;
    let displayNameStylesEnabled;
    let eligible;
    let fetchingSkuIds;
    let guildTemplates;
    let hasLoadedExperiments;
    let id2;
    let invalidAppDirectoryEmbedApplicationIds;
    let isFetchingCurrentQuests;
    let items86;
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
    let tmp73;
    let tmp74;
    let unloadableContentEntryMessageIds;
    let unloadedContentEntryMessageIds;
    let useReducedMotion;
    let version;
    const f102135 = () => {
      const items = [LocalInteractionComponentStateStore.getInteractionComponentStates(), LocalInteractionComponentStateStore.getInteractionComponentStateVersion()];
      return items;
    };
    ref = ref.ref;
    const merged = Object.assign(ref, Object.assign({ ref: 0 }));
    let id;
    let stateFromStores2;
    let stateFromStores7;
    let closure_7;
    let channelSummariesExperiment;
    let items72;
    let stateFromStoresArray9;
    let channel = merged.channel;
    let tmp2 = channel;
    let tmp3 = id;
    let obj = channel(id[59]);
    let items = [MessageStore];
    const items1 = [channel.id];
    const stateFromStores = obj.useStateFromStores(items, () => MessageStore.getMessages(channel.id), items1);
    id = channel.id;
    const guildId = channel.getGuildId();
    const items2 = [GuildStore];
    let tmp5 = GuildStore;
    const obj2 = channel(id[59]);
    const stateFromStores1 = obj2.useStateFromStores(items2, () => GuildStore.getGuild(guildId));
    let systemChannelFlags;
    if (stateFromStores1 != null) {
      systemChannelFlags = stateFromStores1.systemChannelFlags;
    }
    const items3 = [AuthenticationStore];
    const tmp2Result = tmp2(tmp3[59]);
    stateFromStores2 = tmp2Result.useStateFromStores(items3, () => id.getId(), []);
    const InlineAttachmentMedia = tmp2(tmp3[64]).InlineAttachmentMedia;
    const setting = InlineAttachmentMedia.useSetting();
    const InlineEmbedMedia = tmp2(tmp3[64]).InlineEmbedMedia;
    const setting1 = InlineEmbedMedia.useSetting();
    const RenderEmbeds = tmp2(tmp3[64]).RenderEmbeds;
    const setting2 = RenderEmbeds.useSetting();
    const RenderReactions = tmp2(tmp3[64]).RenderReactions;
    const setting3 = RenderReactions.useSetting();
    const DeveloperMode = tmp2(tmp3[64]).DeveloperMode;
    const setting4 = DeveloperMode.useSetting();
    const AnimateEmoji = tmp2(tmp3[64]).AnimateEmoji;
    const setting5 = AnimateEmoji.useSetting();
    const AnimateStickers = tmp2(tmp3[64]).AnimateStickers;
    const setting6 = AnimateStickers.useSetting();
    const GifAutoPlay = tmp2(tmp3[64]).GifAutoPlay;
    const setting7 = GifAutoPlay.useSetting();
    const TimestampHourCycle = tmp2(tmp3[64]).TimestampHourCycle;
    const setting8 = TimestampHourCycle.useSetting();
    const items4 = [ThemeStore];
    const tmp2Result79 = tmp2(tmp3[59]);
    const stateFromStores3 = tmp2Result79.useStateFromStores(items4, () => theme.theme, []);
    const items5 = [stateFromStores];
    const tmp2Result80 = tmp2(tmp3[65]);
    const isMessageSwipeActionsEnabled = tmp2Result80.useIsMessageSwipeActionsEnabled();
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
    const tmp2Result81 = tmp2(tmp3[59]);
    const stateFromStoresObject = tmp2Result81.useStateFromStoresObject(items6, () => {
      let primaryActivity;
      const obj = stateFromStores(id[60]);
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
      const obj = channel(id[61]);
      const tmp = channel;
      const tmp4 = ref;
      if (!obj.areArraysShallowEqual(memo1, ref.current)) {
        const fetchApplications = stateFromStores(id[62]).fetchApplications;
        stateFromStores(id[62]);
        const arr = stateFromStores(id[60])(memo1);
        const found = arr.filter(tmp(tmp2[63]).isNotNullish);
        const iter = found.uniq();
        const applications = fetchApplications(iter.value(), false);
        tmp4.current = memo1;
      }
    }, items9);
    [tmp29, r10132] = guildId(stateFromStores(tmp3[66])(stateFromStores, channel), 2);
    guildId(stateFromStores(tmp3[66])(stateFromStores, channel), 2);
    const items10 = [InviteStore];
    const tmp2Result82 = tmp2(tmp3[59]);
    const stateFromStores4 = tmp2Result82.useStateFromStores(items10, () => InviteStore.getInvites(), []);
    const tmp2Result83 = tmp2(tmp3[67]);
    const fetchVoiceChannelInviteStartTimes = tmp2Result83.useFetchVoiceChannelInviteStartTimes(stateFromStores4);
    const items11 = [ApplicationDirectoryApplicationsStore];
    const tmp2Result84 = tmp2(tmp3[59]);
    const stateFromStoresObject1 = tmp2Result84.useStateFromStoresObject(items11, () => {
      const obj = { appDirectoryEmbedApplications: ApplicationDirectoryApplicationsStore.getApplications(), invalidAppDirectoryEmbedApplicationIds: ApplicationDirectoryApplicationsStore.getInvalidApplicationIds(), appDirectoryEmbedApplicationFetchStates: ApplicationDirectoryApplicationsStore.getApplicationFetchStates() };
      return obj;
    }, []);
    ({ appDirectoryEmbedApplications, invalidAppDirectoryEmbedApplicationIds, appDirectoryEmbedApplicationFetchStates } = stateFromStoresObject1);
    const items12 = [channelSummariesExperiment];
    const tmp2Result85 = tmp2(tmp3[59]);
    const stateFromStoresArray = tmp2Result85.useStateFromStoresArray(items12, () => channelSummariesExperiment.getFetchingOrFailedFetchingIds());
    const items13 = [closure_7];
    const tmp2Result86 = tmp2(tmp3[59]);
    const stateFromStoresArray1 = tmp2Result86.useStateFromStoresArray(items13, () => closure_7.getFetchingIds());
    const items14 = [SKUStore];
    const tmp2Result87 = tmp2(tmp3[59]);
    const stateFromStoresArray2 = tmp2Result87.useStateFromStoresArray(items14, () => fetchingSkuIds.getFetchingSkuIds());
    const items15 = [stateFromStores7];
    const items16 = [id];
    const tmp2Result88 = tmp2(tmp3[59]);
    const stateFromStoresArray3 = tmp2Result88.useStateFromStoresArray(items15, () => {
      const embeddedActivitiesForChannel = EmbeddedActivitiesStore.getEmbeddedActivitiesForChannel(id);
      const mapped = embeddedActivitiesForChannel.map((launchId) => launchId.launchId);
      return mapped.filter(GlobalUtils.isNotNullish);
    }, items16);
    const items17 = [stateFromStores7, tmp21];
    const tmp2Result89 = tmp2(tmp3[59]);
    const stateFromStoresArray4 = tmp2Result89.useStateFromStoresArray(items17, () => {
      const items = [];
      const embeddedActivitiesForChannel = EmbeddedActivitiesStore.getEmbeddedActivitiesForChannel(id);
      function _loop(iter) {
        let closure_0 = iter;
        const userIds = iter.userIds;
        iter = userIds.values();
        const value = iter.next().value;
        let findActivityResult;
        if (null != value) {
          findActivityResult = closure_2_49.findActivity(value, (application_id) => application_id.application_id === applicationId.applicationId);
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
    const items18 = [stateFromStores7];
    const tmp2Result90 = tmp2(tmp3[59]);
    const stateFromStoresArray5 = tmp2Result90.useStateFromStoresArray(items18, () => {
      set = new Set();
      const embeddedActivitiesByChannel = stateFromStores7.getEmbeddedActivitiesByChannel();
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
    const items19 = [stateFromStores7];
    const tmp2Result91 = tmp2(tmp3[59]);
    const stateFromStoresArray6 = tmp2Result91.useStateFromStoresArray(items19, () => {
      let tmp6;
      const launchStates = stateFromStores7.getLaunchStates();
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
    const tmp2Result92 = tmp2(tmp3[59]);
    const stateFromStores5 = tmp2Result92.useStateFromStores(items20, () => mediaPostEmbeds.getMediaPostEmbeds());
    const items21 = [GuildTemplateStore];
    const tmp2Result93 = tmp2(tmp3[59]);
    const stateFromStores6 = tmp2Result93.useStateFromStores(items21, () => guildTemplates.getGuildTemplates(), []);
    const items22 = [GameOrganizationInviteStore];
    const tmp2Result94 = tmp2(tmp3[59]);
    stateFromStores7 = tmp2Result94.useStateFromStores(items22, () => GameOrganizationInviteStore.getInvites(), []);
    const items23 = [GameOrganizationInviteStore];
    const tmp2Result95 = tmp2(tmp3[59]);
    const stateFromStores8 = tmp2Result95.useStateFromStores(items23, () => GameOrganizationInviteStore.getPendingJoinFlowCodes(), []);
    const items24 = [tmp5];
    const items25 = [stateFromStores7];
    const tmp2Result96 = tmp2(tmp3[59]);
    const stateFromStoresArray7 = tmp2Result96.useStateFromStoresArray(items24, () => {
      const items = [];
      const values = stateFromStores7.values();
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
    }, items25);
    const items26 = [items72];
    const tmp46 = stateFromStores(tmp3[68])(stateFromStores, guildId, id);
    const tmp2Result97 = tmp2(tmp3[59]);
    const stateFromStores9 = tmp2Result97.useStateFromStores(items26, () => items72.getBuildOverrides(), []);
    const tmp2Result98 = tmp2(tmp3[69]);
    const codedLinksExperimentEmbeds = tmp2Result98.useCodedLinksExperimentEmbeds();
    const tmp2Result99 = tmp2(tmp3[70]);
    const quests1 = tmp2Result99.useQuests({ fetchPolicy: "cache-or-network", callerSource: "messages_native" });
    ({ quests, isFetchingCurrentQuests } = quests1);
    let found = stateFromStores.filter((type) => type.type === constants.PREMIUM_REFERRAL);
    let mapped = found.map((referralTrialOfferId) => referralTrialOfferId.referralTrialOfferId);
    closure_7 = mapped.filter(tmp2(tmp3[63]).isNotNullish);
    const items27 = [ReferralTrialStore];
    const tmp2Result100 = tmp2(tmp3[59]);
    const stateFromStoresArray8 = tmp2Result100.useStateFromStoresArray(items27, () => {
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
    const tmp2Result101 = tmp2(tmp3[71]);
    const trialOffer = tmp2Result101.useTrialOffer(closure_65);
    const items28 = [UserStore];
    const tmp2Result102 = tmp2(tmp3[59]);
    const stateFromStores10 = tmp2Result102.useStateFromStores(items28, () => {
      const obj = stateFromStores(id[72]);
      return obj.isPremiumExactly(authStore2.getCurrentUser(), TIER_2.TIER_2);
    });
    const items29 = [EditMessageStore];
    const items30 = [id];
    const tmp2Result103 = tmp2(tmp3[59]);
    const stateFromStores11 = tmp2Result103.useStateFromStores(items29, () => EditMessageStore.getEditingMessageId(id), items30);
    const items31 = [PendingReplyStore];
    const items32 = [id];
    const tmp2Result104 = tmp2(tmp3[59]);
    const stateFromStores12 = tmp2Result104.useStateFromStores(items31, () => {
      const pendingReply = PendingReplyStore.getPendingReply(id);
      id = undefined;
      if (pendingReply != null) {
        id = pendingReply.message.id;
      }
      return id;
    }, items32);
    const items33 = [ReadStateStore];
    const items34 = [id];
    const tmp2Result105 = tmp2(tmp3[59]);
    const stateFromStores13 = tmp2Result105.useStateFromStores(items33, () => ReadStateStore.getOldestUnreadMessageId(id), items34);
    const items35 = [GuildVerificationStore];
    const items36 = [guildId];
    const tmp2Result106 = tmp2(tmp3[59]);
    const stateFromStores14 = tmp2Result106.useStateFromStores(items35, () => {
      const canChatInGuildResult = null != guildId && GuildVerificationStore.canChatInGuild(tmp);
      return canChatInGuildResult;
    }, items36);
    const items37 = [PermissionStore];
    const items38 = [channel];
    const tmp2Result107 = tmp2(tmp3[59]);
    const stateFromStores15 = tmp2Result107.useStateFromStores(items37, () => PermissionStore.can(constants2.SEND_MESSAGES, channel), items38);
    const items39 = [VoiceStateStore];
    const items40 = [stateFromStores2];
    const tmp60 = stateFromStores(tmp3[73])(id);
    const tmp2Result108 = tmp2(tmp3[59]);
    const stateFromStores16 = tmp2Result108.useStateFromStores(items39, () => VoiceStateStore.getUserVoiceChannelId(set2, stateFromStores2), items40);
    const items41 = [RTCConnectionStore];
    const tmp2Result109 = tmp2(tmp3[59]);
    const stateFromStores17 = tmp2Result109.useStateFromStores(items41, () => channelId.getChannelId(), []);
    const items42 = [ReferencedMessageStore];
    const items43 = [channel];
    const tmp2Result110 = tmp2(tmp3[59]);
    const stateFromStores18 = tmp2Result110.useStateFromStores(items42, () => {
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
    }, items43);
    const items44 = [GiftCodeStore];
    const tmp2Result111 = tmp2(tmp3[59]);
    const stateFromStoresObject2 = tmp2Result111.useStateFromStoresObject(items44, () => {
      const obj = { resolvingGiftCodes: GiftCodeStore.getResolvingCodes(), resolvedGiftCodes: GiftCodeStore.getResolvedCodes(), acceptingGiftCodes: GiftCodeStore.getAcceptingCodes() };
      return obj;
    }, []);
    ({ resolvingGiftCodes, resolvedGiftCodes, acceptingGiftCodes } = stateFromStoresObject2);
    const items45 = [ChannelRTCStore];
    const items46 = [id];
    const tmp2Result112 = tmp2(tmp3[59]);
    const stateFromStores19 = tmp2Result112.useStateFromStores(items45, () => ChannelRTCStore.getParticipants(id).length, items46);
    const items47 = [UploadStore];
    const items48 = [id];
    const tmp2Result113 = tmp2(tmp3[59]);
    const stateFromStores20 = tmp2Result113.useStateFromStores(items47, () => UploadStore.getFiles(id), items48);
    const items49 = [ReferencedMessageStore];
    const items50 = [id];
    const tmp2Result114 = tmp2(tmp3[59]);
    const stateFromStores21 = tmp2Result114.useStateFromStores(items49, () => ReferencedMessageStore.getReplyIdsForChannel(id), items50);
    const items51 = [stateFromStores2];
    const tmp2Result115 = tmp2(tmp3[59]);
    const stateFromStoresObject3 = tmp2Result115.useStateFromStoresObject(items51, () => ({ useReducedMotion: stateFromStores2.useReducedMotion, roleStyle: stateFromStores2.roleStyle, officialMessageStyle: stateFromStores2.officialMessageStyle, saturation: stateFromStores2.saturation, displayNameStylesEnabled: stateFromStores2.displayNameStylesEnabled }), []);
    ({ useReducedMotion, roleStyle, officialMessageStyle, saturation, displayNameStylesEnabled } = stateFromStoresObject3);
    const items52 = [ThreadMessageStore];
    const items53 = [id];
    const tmp2Result116 = tmp2(tmp3[59]);
    const stateFromStores22 = tmp2Result116.useStateFromStores(items52, () => ThreadMessageStore.getChannelThreadsVersion(id), items53);
    const items54 = [InteractionStore];
    const tmp2Result117 = tmp2(tmp3[59]);
    const stateFromStoresObject4 = tmp2Result117.useStateFromStoresObject(items54, () => messageInteractionStates.getMessageInteractionStates());
    const items55 = [LocalInteractionComponentStateStore];
    const tmp2Result118 = tmp2(tmp3[59]);
    [tmp73, tmp74] = guildId(tmp2Result118.useStateFromStores(items55, f102135, [], tmp2(tmp3[74]).isVersionEqual), 2);
    guildId(tmp2Result118.useStateFromStores(items55, f102135, [], tmp2(tmp3[74]).isVersionEqual), 2);
    const items56 = [ExperimentStore];
    const tmp2Result119 = tmp2(tmp3[59]);
    let stateFromStores23 = tmp2Result119.useStateFromStores(items56, () => hasLoadedExperiments.hasLoadedExperiments);
    const tmp2Result120 = tmp2(tmp3[75]);
    const isSpamMessageRequest = tmp2Result120.useIsSpamMessageRequest(channel.id);
    let tmp78 = null != stateFromStores;
    const tmp2Result121 = tmp2(tmp3[76]);
    const isMessageRequest = tmp2Result121.useIsMessageRequest(channel.id);
    const tmp27 = guildId;
    const tmp30 = InviteStore;
    const tmp58 = PermissionStore;
    const tmp61 = VoiceStateStore;
    if (tmp78) {
      tmp78 = stateFromStores.ready || stateFromStores.cached;
    }
    const items57 = [GuildScheduledEventStore];
    const tmp80 = null != stateFromStores && stateFromStores.cached;
    const tmp81 = null != stateFromStores && stateFromStores.ready && !stateFromStores.loadingMore;
    const tmp2Result122 = tmp2(tmp3[59]);
    const stateFromStores24 = tmp2Result122.useStateFromStores(items57, () => rsvpVersion.getRsvpVersion());
    const items58 = [GuildAutomodMessageStore];
    const tmp2Result123 = tmp2(tmp3[59]);
    const stateFromStores25 = tmp2Result123.useStateFromStores(items58, () => messagesVersion.getMessagesVersion());
    const items59 = [GuildMemberStore];
    const tmp2Result124 = tmp2(tmp3[59]);
    const stateFromStores26 = tmp2Result124.useStateFromStores(items59, () => communicationDisabledVersion.getCommunicationDisabledVersion());
    const items60 = [GuildMemberStore];
    const items61 = [guildId, stateFromStores];
    const tmp2Result125 = tmp2(tmp3[59]);
    const stateFromStoresObject5 = tmp2Result125.useStateFromStoresObject(items60, () => {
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
    }, items61);
    const items62 = [tmp58];
    const tmp2Result126 = tmp2(tmp3[59]);
    const stateFromStores27 = tmp2Result126.useStateFromStores(items62, () => PermissionStore.can(constants2.MODERATE_MEMBERS, stateFromStores1));
    let id1;
    const useCurrentUserCommunicationDisabled = tmp2(tmp3[78]).useCurrentUserCommunicationDisabled;
    tmp2(tmp3[78]);
    if (stateFromStores1 != null) {
      id1 = stateFromStores1.id;
    }
    const items63 = [LocaleStore];
    const tmp89 = tmp27(useCurrentUserCommunicationDisabled(id1), 2)[1];
    const tmp2Result128 = tmp2(tmp3[59]);
    const stateFromStores28 = tmp2Result128.useStateFromStores(items63, () => locale.locale);
    const tmp2Result129 = tmp2(tmp3[79]);
    const isPaymentsBlocked = tmp2Result129.useIsPaymentsBlocked();
    const items64 = [JoinedThreadsStore];
    const tmp2Result130 = tmp2(tmp3[59]);
    const stateFromStores29 = tmp2Result130.useStateFromStores(items64, () => {
      const hasJoinedResult = channel.isForumPost() && JoinedThreadsStore.hasJoined(id);
      return hasJoinedResult;
    });
    const items65 = [MediaPostSharePromptStore];
    const tmp2Result131 = tmp2(tmp3[59]);
    const stateFromStores30 = tmp2Result131.useStateFromStores(items65, () => MediaPostSharePromptStore.shouldDisplayPrompt(id));
    const items66 = [PushFeedbackStore];
    const tmp2Result132 = tmp2(tmp3[59]);
    const stateFromStores31 = tmp2Result132.useStateFromStores(items66, () => eligible.isEligible());
    const items67 = [stateFromStoresArray9];
    const tmp2Result133 = tmp2(tmp3[59]);
    const stateFromStores32 = tmp2Result133.useStateFromStores(items67, () => stateFromStoresArray9.getLazyCacheStatus());
    const tmp2Result134 = tmp2(tmp3[80]);
    const messageJumpAndroidKeyboardHeight = tmp2Result134.useMessageJumpAndroidKeyboardHeight();
    const tmp97 = stateFromStores(tmp3[81])();
    const tmp2Result135 = tmp2(tmp3[82]);
    channelSummariesExperiment = tmp2Result135.useChannelSummariesExperiment(channel);
    const items68 = [SummaryStore];
    const items69 = [channelSummariesExperiment, channel.id];
    const tmp2Result136 = tmp2(tmp3[59]);
    const stateFromStores33 = tmp2Result136.useStateFromStores(items68, () => {
      let selectedSummaryResult = null;
      if (channelSummariesExperiment) {
        selectedSummaryResult = SummaryStore.selectedSummary(channel.id);
      }
      return selectedSummaryResult;
    }, items69);
    const items70 = [channel.id, , , , ];
    ({ hasMoreAfter: arr74[1], hasMoreBefore: arr74[2], length: arr74[3], ready: arr74[4] } = stateFromStores);
    const tmp100 = stateFromStores(tmp3[83])(channel.id);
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
    }, items70);
    const tmp2Result137 = tmp2(tmp3[85]);
    const shouldTrackAnnouncementMessageViews = tmp2Result137.useShouldTrackAnnouncementMessageViews({ guild: stateFromStores1, channel, messages: stateFromStores, isMessagesReady: tmp78 });
    const tmp2Result138 = tmp2(tmp3[85]);
    const shouldTrackRichPresenceInviteEmbedViews = tmp2Result138.useShouldTrackRichPresenceInviteEmbedViews({ messages: stateFromStores, isMessagesReady: tmp78 });
    const tmp2Result139 = tmp2(tmp3[85]);
    const shouldTrackOfficialMessageViews = tmp2Result139.useShouldTrackOfficialMessageViews({ guild: stateFromStores1, messages: stateFromStores, isMessagesReady: tmp78 });
    const tmp2Result140 = tmp2(tmp3[85]);
    const shouldTrackVoiceInviteEmbedViews = tmp2Result140.useShouldTrackVoiceInviteEmbedViews({ messages: stateFromStores, isMessagesReady: tmp78 });
    const tmp2Result141 = tmp2(tmp3[86]);
    const shouldDisplaySpoilerObscurity = tmp2Result141.useShouldDisplaySpoilerObscurity(channel);
    const items71 = [id, guildId];
    const tmp2Result142 = tmp2(tmp3[87]);
    const isAgeVerified = tmp2Result142.useIsAgeVerified();
    const effect2 = obj6.useEffect(() => {
      let obj = stateFromStores(id[88]);
      obj.handleChannelSelect();
      return () => {
        const obj = stateFromStores(id[88]);
        obj.handleChannelSelect();
      };
    }, items71);
    const tmp2Result143 = tmp2(tmp3[89]);
    const shouldDisableInteractiveComponents = tmp2Result143.useShouldDisableInteractiveComponents(channel.id);
    items72 = [];
    const tmp110 = closure_28(channel.id);
    let item = stateFromStores.forEach((messageReference) => {
      messageReference = messageReference.messageReference;
      let message_id;
      if (messageReference != null) {
        message_id = messageReference.message_id;
      }
      if (null != message_id) {
        items72.push(message_id);
      }
    });
    const items73 = [ExplicitMediaStore];
    const items74 = [id];
    const tmp112 = closure_29(items72);
    const tmp2Result144 = tmp2(tmp3[59]);
    const stateFromStores34 = tmp2Result144.useStateFromStores(items73, () => ExplicitMediaStore.getChannelFpInfo(id), items74);
    const items75 = [FamilyCenterPendingConnectionStore];
    const tmp2Result145 = tmp2(tmp3[59]);
    const stateFromStores35 = tmp2Result145.useStateFromStores(items75, () => pendingConnection.getPendingConnection());
    const tmp115 = stateFromStores(tmp3[90])();
    ({ unloadedContentEntryMessageIds, unloadableContentEntryMessageIds } = stateFromStores(tmp3[91])(stateFromStores));
    stateFromStores(tmp3[91])(stateFromStores);
    const items76 = [UserStore];
    const tmp2Result146 = tmp2(tmp3[59]);
    const stateFromStores36 = tmp2Result146.useStateFromStores(items76, () => {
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
    const items77 = [BasicGuildStore];
    const tmp2Result147 = tmp2(tmp3[59]);
    const stateFromStores37 = tmp2Result147.useStateFromStores(items77, () => version.getVersion());
    const tmp2Result148 = tmp2(tmp3[92]);
    const colorStore = tmp2Result148.useColorStore((palette) => Object.keys(palette.palette).length);
    const items78 = [EmojiStore];
    const tmp2Result149 = tmp2(tmp3[59]);
    const stateFromStores38 = tmp2Result149.useStateFromStores(items78, () => EmojiStore.getGuildEmoji(guildId));
    const items79 = [tmp61];
    const items80 = [guildId];
    const tmp2Result150 = tmp2(tmp3[59]);
    const stateFromStores39 = tmp2Result150.useStateFromStores(items79, () => {
      if (null == guildId) {
        return null;
      } else {
        const voiceStates = VoiceStateStore.getVoiceStates(tmp);
        const obj = messages_MessagesUtils;
        return obj.getVoiceStateChannelSummaryFromVoiceStates(voiceStates);
      }
    }, items80);
    const items81 = [SortedVoiceStateStore, VoiceChannelStartTimeStore, tmp30, ChannelStore];
    const tmp2Result151 = tmp2(tmp3[59]);
    const stateFromStoresObject6 = tmp2Result151.useStateFromStoresObject(items81, () => {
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
          let obj4 = channel(id[93]);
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
    const items82 = [SessionsStore];
    const tmp2Result152 = tmp2(tmp3[59]);
    stateFromStoresArray9 = tmp2Result152.useStateFromStoresArray(items82, () => {
      const items = [...closure_1_52.getRemoteActivities(), ...closure_1_52.getHiddenActivities()];
      return items.filter(channel(id[63]).isNotNullish);
    });
    const items83 = [ActivityLauncherStore];
    const tmp2Result153 = tmp2(tmp3[59]);
    const stateFromStoresObject7 = tmp2Result153.useStateFromStoresObject(items83, () => stateFromStoresArray9.reduce((acc, application_id) => {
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
    const items84 = [AuthorizedAppsStore];
    const tmp2Result154 = tmp2(tmp3[59]);
    const stateFromStoresArray10 = tmp2Result154.useStateFromStoresArray(items84, () => {
      const items = [authStore.getNewestTokens(), authStore.getApplicationFetchStateVersion()];
      return items;
    }, []);
    const items85 = [UserStore];
    const tmp2Result155 = tmp2(tmp3[59]);
    const stateFromStores40 = tmp2Result155.useStateFromStores(items85, () => {
      const currentUser = authStore2.getCurrentUser();
      let displayNameStyles;
      if (currentUser != null) {
        displayNameStyles = currentUser.displayNameStyles;
      }
      return displayNameStyles;
    });
    const tmp2Result156 = tmp2(tmp3[94]);
    const socialLayerStorefrontEmbedData = tmp2Result156.useSocialLayerStorefrontEmbedData(stateFromStores);
    const obj3 = { profile: tmp2(tmp3[96]).Profiles.Messages, children: items86 };
    const tmp128 = stateFromStores(tmp3[95])(stateFromStores);
    const tmp26Result = stateFromStores(tmp3[96]);
    let isThreadResult = channel.isThread();
    const tmp129 = closure_68;
    if (isThreadResult) {
      isThreadResult = closure_67(tmp26(tmp3[97]), { absolute: true });
    }
    items86 = [isThreadResult, ];
    let obj4 = { ref, theme: stateFromStores3, saturation, isStaff: stateFromStores36, animateEmoji: setting5, animateStickers: setting6, containerWidth: tmp115, gifAutoPlay: setting7, timestampHourCycle: setting8, inlineAttachmentMedia: setting, inlineEmbedMedia: setting1, renderEmbeds: setting2, renderReactions: setting3, developerMode: setting4, roleStyle, officialMessageStyle, guildId, currentUserId: stateFromStores2, channelId: id, isMessagesReady: tmp78, isMessagesCached: tmp80, isMessagesAckable: tmp81, isMessageRequest, isSpamMessageRequest, messageAuthorActivities: stateFromStoresObject, invites: stateFromStores4, appDirectoryEmbedApplications, invalidAppDirectoryEmbedApplicationIds, invalidApplicationIds: stateFromStoresArray, applicationAssetFetchingIds: stateFromStoresArray1, messages: stateFromStores, messagesWithActivitiesLaunching: stateFromStoresArray6, activityInstanceIds: stateFromStoresArray3, activityParticipants: stateFromStoresArray5, activityInstancePresenceDetails: stateFromStoresArray4, appDirectoryEmbedApplicationFetchStates, mediaPostPreviewEmbeds: stateFromStores5, guildTemplates: stateFromStores6, gameOrganizationInvites: stateFromStores7, joinedGameOrganizationGuildIds: stateFromStoresArray7, pendingGameOrganizationJoinFlowCodes: stateFromStores8, userProfileEmbedUsers: tmp46, buildOverrides: stateFromStores9, fetchingSkuIds: stateFromStoresArray2, socialLayerStorefrontEmbedData, conjureProjectLinkEmbeds: tmp128, experimentEmbeds: codedLinksExperimentEmbeds, quests, isFetchingCurrentQuests, editingMessageId: stateFromStores11, replyingMessageId: stateFromStores12, oldestUnreadMessageId: stateFromStores13, canChat: stateFromStores14, canSendMessages: stateFromStores15, isCallActive: tmp60, voiceStatePrivateChannelId: stateFromStores16, currentClientVoiceChannelId: stateFromStores17, voiceStateChannelIdSummaryForGuild: stateFromStores39, resolvingGiftCodes, resolvedGiftCodes, acceptingGiftCodes, participantsLength: stateFromStores19, uploads: stateFromStores20, repliedIds: stateFromStores21, useReducedMotion, displayNameStylesEnabled, channelThreadsVersion: stateFromStores22, rsvpVersion: stateFromStores24, failedMessagesVersion: stateFromStores25, communicationDisabledVersion: stateFromStores26, messageAuthorMembers: stateFromStoresObject5, forwardGuildsVersion: stateFromStores37, interactionStates: stateFromStoresObject4, interactionComponentStates: tmp73, interactionComponentStatesVersion: tmp74, hasLoadedExperiments: stateFromStores23, guildSystemChannelFlags: systemChannelFlags, currentUserCommunicationDisabled: tmp89, renderCommunicationDisabled: stateFromStores27, userSettingsLocale: stateFromStores28, paymentsBlocked: isPaymentsBlocked, isFollowingForumPost: stateFromStores29, showMediaPostSharePrompt: stateFromStores30, showPushFeedback: stateFromStores31, cacheStoreLoaded: "initializing" !== stateFromStores32, androidKeyboardHeight: messageJumpAndroidKeyboardHeight, selectedSummary: stateFromStores33, selectedConversation: tmp100, keyboardType: tmp97, shouldTrackAnnouncementMessageViews, shouldTrackRichPresenceInviteEmbedViews, shouldTrackOfficialMessageViews, shouldTrackVoiceInviteEmbedViews, shouldObscureSpoiler: shouldDisplaySpoilerObscurity, shouldDisableInteractiveComponents, channelPolls: tmp110, messageReferencePolls: tmp112, explicitMediaFalsePositiveInfo: stateFromStores34, familyCenterPendingConnection: stateFromStores35, threadStartingReferenceMessage: stateFromStores18, unloadedContentEntryMessageIds, unloadableContentEntryMessageIds, resolvedReferralTrialOfferIds: stateFromStoresArray8, referralTrialOfferId: id2, isPremiumTier2User: stateFromStores10, activityInviteMessageIds: tmp29, guildInviteColorsFetched: colorStore, isAgeVerified, guildEmojis: stateFromStores38, enableSwipeActions: isMessageSwipeActionsEnabled, selfActivities: stateFromStoresArray9, activityLaunchJoinStates: stateFromStoresObject7, authorizedAppsTokens: stateFromStoresArray10, currentUserDisplayNameStyles: stateFromStores40, voiceInviteDataByChannelId: stateFromStoresObject6, officialMessageColor };
    const tmp133 = closure_67;
    const tmp26Result2 = stateFromStores(tmp3[98]);
    if (stateFromStores23) {
      stateFromStores23 = tmp78;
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
    items86[1] = tmp133(tmp26Result2, obj4);
    return tmp129(tmp26Result, obj3);
  }
}
({ useChannelPollInteractions: closure_28, useMessagePollInteractions: closure_29 } = PollsInteractionStore);
({ ActivityActionTypes: closure_59, ChannelTypesSets: closure_60, ME: closure_61, MessageTypes: closure_62, Permissions: closure_63 } = Constants);
let closure_64 = GameOrganizationInviteConstants.GameOrganizationInviteStates;
({ PREMIUM_TIER_2_REFERRAL_TRIAL_ID: closure_65, PremiumTypes: closure_66 } = PremiumConstants);
({ jsx: closure_67, jsxs: closure_68 } = Fragment);
MessagesConnected.displayName = "MessagesConnected";
let result = size.fileFinishedImporting("modules/messages/native/Messages.tsx");

export default MessagesConnected;
