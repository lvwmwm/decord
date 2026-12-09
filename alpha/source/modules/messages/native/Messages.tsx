// Module ID: 11774
// Function ID: 11775
// Name: Messages
// Dependencies: [32, 19, 5205, 5052, 7760, 2171, 11775, 9708, 5397, 11776, 6081, 5623, 8615, 11516, 11520, 7629, 8420, 8375, 5835, 6029, 8632, 8389, 11777, 8390, 7569, 11778, 11779, 6022, 11780, 11781, 8392, 11636, 5138, 8241, 2196, 1193, 502, 5053, 11782, 11783, 5116, 5075, 6039, 5823, 6131, 5136, 5586, 5413, 5396, 5408, 8396, 1389, 5409, 6591, 11812, 5414, 1071, 11517, 1391, 21, 504, 12, 558, 7628, 1257, 5028, 11813, 11820, 11824, 11827, 11831, 9683, 6019, 2180, 8447, 6054, 11666, 11667, 11468, 8441, 10207, 11835, 5792, 11638, 11836, 11839, 11515, 8874, 5851, 11522, 8631, 11840, 11844, 8650, 5834, 11845, 11851, 11859, 10568, 11860, 2]

// Module 11774 (Messages)
import GlobalUtils from "GlobalUtils" /* 1257 */;
import messages_MessagesUtils from "messages/MessagesUtils" /* 11468 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 11517 */;
import DimensionActionCreatorsDefault from "DimensionActionCreators" /* 11839 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5205 */;
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5052 */;
import ApplicationAssetsStore from "ApplicationAssetsStore" /* 7760 */;
import ApplicationStore from "ApplicationStore" /* 2171 */;
import BuildOverrideStore from "BuildOverrideStore" /* 11775 */;
import CacheStore from "CacheStore" /* 9708 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5397 */;
import VoiceChannelStartTimeStore from "VoiceChannelStartTimeStore" /* 11776 */;
import EmojiStore from "EmojiStore" /* 6081 */;
import ExperimentStore from "ExperimentStore" /* 5623 */;
import ExplicitMediaStore from "ExplicitMediaStore" /* 8615 */;
import GameOrganizationInviteStore from "GameOrganizationInviteStore" /* 11516 */;
import GameOrganizationApplicationConfigStore from "GameOrganizationApplicationConfigStore" /* 11520 */;
import ApplicationDirectoryApplicationsStore from "ApplicationDirectoryApplicationsStore" /* 7629 */;
import BasicGuildStore from "BasicGuildStore" /* 8420 */;
import GuildAutomodMessageStore from "GuildAutomodMessageStore" /* 8375 */;
import GuildScheduledEventStore from "GuildScheduledEventStore" /* 5835 */;
import GuildTemplateStore from "GuildTemplateStore" /* 6029 */;
import LocalInteractionComponentStateStore from "LocalInteractionComponentStateStore" /* 8632 */;
import InteractionStore from "InteractionStore" /* 8389 */;
import MediaPostEmbedStore from "MediaPostEmbedStore" /* 11777 */;
import MediaPostSharePromptStore from "MediaPostSharePromptStore" /* 8390 */;
import AuthorizedAppsStore from "AuthorizedAppsStore" /* 7569 */;
import FamilyCenterPendingConnectionStore from "FamilyCenterPendingConnectionStore" /* 11778 */;
import PollsInteractionStore from "PollsInteractionStore" /* 11779 */;
import ReferralTrialStore from "ReferralTrialStore" /* 6022 */;
import PushFeedbackStore from "PushFeedbackStore" /* 11780 */;
import PendingReplyStore from "PendingReplyStore" /* 11781 */;
import ReferencedMessageStore from "ReferencedMessageStore" /* 8392 */;
import SummaryStore from "SummaryStore" /* 11636 */;
import JoinedThreadsStore from "JoinedThreadsStore" /* 5138 */;
import ThreadMessageStore from "ThreadMessageStore" /* 8241 */;
import LocaleStore from "LocaleStore" /* 2196 */;
import ThemeStore from "ThemeStore" /* 1193 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ChannelStore from "ChannelStore" /* 5053 */;
import EditMessageStore from "EditMessageStore" /* 11782 */;
import GiftCodeStore from "GiftCodeStore" /* 11783 */;
import GuildMemberStore from "GuildMemberStore" /* 5116 */;
import GuildStore from "GuildStore" /* 5075 */;
import GuildVerificationStore from "GuildVerificationStore" /* 6039 */;
import InviteStore from "InviteStore" /* 5823 */;
import MessageStore from "MessageStore" /* 6131 */;
import PermissionStore from "PermissionStore" /* 5136 */;
import PresenceStore from "PresenceStore" /* 5586 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5413 */;
import ReadStateStore from "ReadStateStore" /* 5396 */;
import SessionsStore from "SessionsStore" /* 5408 */;
import UploadStore from "UploadStore" /* 8396 */;
import UserStore from "UserStore" /* 1389 */;
import VoiceStateStore from "VoiceStateStore" /* 5409 */;
import SKUStore from "SKUStore" /* 6591 */;
import ActivityLauncherStore from "ActivityLauncherStore" /* 11812 */;
import SortedVoiceStateStore from "SortedVoiceStateStore" /* 5414 */;
import Constants from "Constants" /* 1071 */;
import PremiumConstants from "PremiumConstants" /* 1391 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

let invites, messageReference, relevantUserTrialOffer, set, state, voiceStatesForChannelAlt;

let closure_29;
let closure_30;
let closure_60;
let closure_61;
let closure_62;
let closure_63;
let closure_64;
let closure_66;
let closure_67;
let closure_68;
let closure_69;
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
    let guildTemplates;
    let hasLoadedExperiments;
    let id2;
    let invalidAppDirectoryEmbedApplicationIds;
    let isFetchingCurrentQuests;
    let items87;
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
    let tmp74;
    let tmp75;
    let unloadableContentEntryMessageIds;
    let unloadedContentEntryMessageIds;
    let useReducedMotion;
    let version;
    const f102095 = () => {
      const items = [LocalInteractionComponentStateStore.getInteractionComponentStates(), LocalInteractionComponentStateStore.getInteractionComponentStateVersion()];
      return items;
    };
    ref = ref.ref;
    const merged = Object.assign(ref, Object.assign({ ref: 0 }));
    let id;
    let stateFromStores2;
    let stateFromStores8;
    let closure_7;
    let channelSummariesExperiment;
    let items73;
    let stateFromStoresArray9;
    let channel = merged.channel;
    let tmp2 = channel;
    let tmp3 = id;
    let obj = channel(id[60]);
    let items = [MessageStore];
    const items1 = [channel.id];
    const stateFromStores = obj.useStateFromStores(items, () => MessageStore.getMessages(channel.id), items1);
    id = channel.id;
    const guildId = channel.getGuildId();
    const items2 = [GuildStore];
    let tmp5 = GuildStore;
    const obj2 = channel(id[60]);
    const stateFromStores1 = obj2.useStateFromStores(items2, () => GuildStore.getGuild(guildId));
    let systemChannelFlags;
    if (stateFromStores1 != null) {
      systemChannelFlags = stateFromStores1.systemChannelFlags;
    }
    const items3 = [AuthenticationStore];
    const tmp2Result = tmp2(tmp3[60]);
    stateFromStores2 = tmp2Result.useStateFromStores(items3, () => id.getId(), []);
    const InlineAttachmentMedia = tmp2(tmp3[65]).InlineAttachmentMedia;
    const setting = InlineAttachmentMedia.useSetting();
    const InlineEmbedMedia = tmp2(tmp3[65]).InlineEmbedMedia;
    const setting1 = InlineEmbedMedia.useSetting();
    const RenderEmbeds = tmp2(tmp3[65]).RenderEmbeds;
    const setting2 = RenderEmbeds.useSetting();
    const RenderReactions = tmp2(tmp3[65]).RenderReactions;
    const setting3 = RenderReactions.useSetting();
    const DeveloperMode = tmp2(tmp3[65]).DeveloperMode;
    const setting4 = DeveloperMode.useSetting();
    const AnimateEmoji = tmp2(tmp3[65]).AnimateEmoji;
    const setting5 = AnimateEmoji.useSetting();
    const AnimateStickers = tmp2(tmp3[65]).AnimateStickers;
    const setting6 = AnimateStickers.useSetting();
    const GifAutoPlay = tmp2(tmp3[65]).GifAutoPlay;
    const setting7 = GifAutoPlay.useSetting();
    const TimestampHourCycle = tmp2(tmp3[65]).TimestampHourCycle;
    const setting8 = TimestampHourCycle.useSetting();
    const items4 = [ThemeStore];
    const tmp2Result80 = tmp2(tmp3[60]);
    const stateFromStores3 = tmp2Result80.useStateFromStores(items4, () => theme.theme, []);
    const items5 = [stateFromStores];
    const tmp2Result81 = tmp2(tmp3[66]);
    const isMessageSwipeActionsEnabled = tmp2Result81.useIsMessageSwipeActionsEnabled();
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
    const tmp2Result82 = tmp2(tmp3[60]);
    const stateFromStoresObject = tmp2Result82.useStateFromStoresObject(items6, () => {
      let primaryActivity;
      const obj = stateFromStores(id[61]);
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
      const obj = channel(id[62]);
      const tmp = channel;
      const tmp4 = ref;
      if (!obj.areArraysShallowEqual(memo1, ref.current)) {
        const fetchApplications = stateFromStores(id[63]).fetchApplications;
        stateFromStores(id[63]);
        const arr = stateFromStores(id[61])(memo1);
        const found = arr.filter(tmp(tmp2[64]).isNotNullish);
        const iter = found.uniq();
        const applications = fetchApplications(iter.value(), false);
        tmp4.current = memo1;
      }
    }, items9);
    [tmp29, r10132] = guildId(stateFromStores(tmp3[67])(stateFromStores, channel), 2);
    guildId(stateFromStores(tmp3[67])(stateFromStores, channel), 2);
    const items10 = [InviteStore];
    const tmp2Result83 = tmp2(tmp3[60]);
    const stateFromStores4 = tmp2Result83.useStateFromStores(items10, () => InviteStore.getInvites(), []);
    const tmp2Result84 = tmp2(tmp3[68]);
    const fetchVoiceChannelInviteStartTimes = tmp2Result84.useFetchVoiceChannelInviteStartTimes(stateFromStores4);
    const items11 = [ApplicationDirectoryApplicationsStore];
    const tmp2Result85 = tmp2(tmp3[60]);
    const stateFromStoresObject1 = tmp2Result85.useStateFromStoresObject(items11, () => {
      const obj = { appDirectoryEmbedApplications: ApplicationDirectoryApplicationsStore.getApplications(), invalidAppDirectoryEmbedApplicationIds: ApplicationDirectoryApplicationsStore.getInvalidApplicationIds(), appDirectoryEmbedApplicationFetchStates: ApplicationDirectoryApplicationsStore.getApplicationFetchStates() };
      return obj;
    }, []);
    ({ appDirectoryEmbedApplications, invalidAppDirectoryEmbedApplicationIds, appDirectoryEmbedApplicationFetchStates } = stateFromStoresObject1);
    const items12 = [channelSummariesExperiment];
    const tmp2Result86 = tmp2(tmp3[60]);
    const stateFromStoresArray = tmp2Result86.useStateFromStoresArray(items12, () => channelSummariesExperiment.getFetchingOrFailedFetchingIds());
    const items13 = [closure_7];
    const tmp2Result87 = tmp2(tmp3[60]);
    const stateFromStoresArray1 = tmp2Result87.useStateFromStoresArray(items13, () => closure_7.getFetchingIds());
    const items14 = [SKUStore];
    const tmp2Result88 = tmp2(tmp3[60]);
    const stateFromStoresArray2 = tmp2Result88.useStateFromStoresArray(items14, () => fetchingSkuIds.getFetchingSkuIds());
    const items15 = [stateFromStores8];
    const items16 = [id];
    const tmp2Result89 = tmp2(tmp3[60]);
    const stateFromStoresArray3 = tmp2Result89.useStateFromStoresArray(items15, () => {
      const embeddedActivitiesForChannel = EmbeddedActivitiesStore.getEmbeddedActivitiesForChannel(id);
      const mapped = embeddedActivitiesForChannel.map((launchId) => launchId.launchId);
      return mapped.filter(GlobalUtils.isNotNullish);
    }, items16);
    const items17 = [stateFromStores8, tmp21];
    const tmp2Result90 = tmp2(tmp3[60]);
    const stateFromStoresArray4 = tmp2Result90.useStateFromStoresArray(items17, () => {
      const items = [];
      const embeddedActivitiesForChannel = EmbeddedActivitiesStore.getEmbeddedActivitiesForChannel(id);
      function _loop(iter) {
        let closure_0 = iter;
        const userIds = iter.userIds;
        iter = userIds.values();
        const value = iter.next().value;
        let findActivityResult;
        if (null != value) {
          findActivityResult = closure_2_50.findActivity(value, (application_id) => application_id.application_id === applicationId.applicationId);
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
    const items18 = [stateFromStores8];
    const tmp2Result91 = tmp2(tmp3[60]);
    const stateFromStoresArray5 = tmp2Result91.useStateFromStoresArray(items18, () => {
      set = new Set();
      const embeddedActivitiesByChannel = stateFromStores8.getEmbeddedActivitiesByChannel();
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
    const items19 = [stateFromStores8];
    const tmp2Result92 = tmp2(tmp3[60]);
    const stateFromStoresArray6 = tmp2Result92.useStateFromStoresArray(items19, () => {
      let tmp6;
      const launchStates = stateFromStores8.getLaunchStates();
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
    const tmp2Result93 = tmp2(tmp3[60]);
    const stateFromStores5 = tmp2Result93.useStateFromStores(items20, () => mediaPostEmbeds.getMediaPostEmbeds());
    const items21 = [GuildTemplateStore];
    const tmp2Result94 = tmp2(tmp3[60]);
    const stateFromStores6 = tmp2Result94.useStateFromStores(items21, () => guildTemplates.getGuildTemplates(), []);
    const items22 = [GameOrganizationApplicationConfigStore];
    const tmp2Result95 = tmp2(tmp3[60]);
    const stateFromStores7 = tmp2Result95.useStateFromStores(items22, () => configs.getConfigs());
    const items23 = [GameOrganizationInviteStore];
    const tmp2Result96 = tmp2(tmp3[60]);
    stateFromStores8 = tmp2Result96.useStateFromStores(items23, () => GameOrganizationInviteStore.getInvites(), []);
    const items24 = [GameOrganizationInviteStore];
    const tmp2Result97 = tmp2(tmp3[60]);
    const stateFromStores9 = tmp2Result97.useStateFromStores(items24, () => GameOrganizationInviteStore.getPendingJoinFlowCodes(), []);
    const items25 = [tmp5];
    const items26 = [stateFromStores8];
    const tmp2Result98 = tmp2(tmp3[60]);
    const stateFromStoresArray7 = tmp2Result98.useStateFromStoresArray(items25, () => {
      const items = [];
      const values = stateFromStores8.values();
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
    }, items26);
    const items27 = [items73];
    const tmp47 = stateFromStores(tmp3[69])(stateFromStores, guildId, id);
    const tmp2Result99 = tmp2(tmp3[60]);
    const stateFromStores10 = tmp2Result99.useStateFromStores(items27, () => items73.getBuildOverrides(), []);
    const tmp2Result100 = tmp2(tmp3[70]);
    const codedLinksExperimentEmbeds = tmp2Result100.useCodedLinksExperimentEmbeds();
    const tmp2Result101 = tmp2(tmp3[71]);
    const quests1 = tmp2Result101.useQuests({ fetchPolicy: "cache-or-network", callerSource: "messages_native" });
    ({ quests, isFetchingCurrentQuests } = quests1);
    let found = stateFromStores.filter((type) => type.type === constants.PREMIUM_REFERRAL);
    let mapped = found.map((referralTrialOfferId) => referralTrialOfferId.referralTrialOfferId);
    closure_7 = mapped.filter(tmp2(tmp3[64]).isNotNullish);
    const items28 = [ReferralTrialStore];
    const tmp2Result102 = tmp2(tmp3[60]);
    const stateFromStoresArray8 = tmp2Result102.useStateFromStoresArray(items28, () => {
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
    const tmp2Result103 = tmp2(tmp3[72]);
    const trialOffer = tmp2Result103.useTrialOffer(closure_66);
    const items29 = [UserStore];
    const tmp2Result104 = tmp2(tmp3[60]);
    const stateFromStores11 = tmp2Result104.useStateFromStores(items29, () => {
      const obj = stateFromStores(id[73]);
      return obj.isPremiumExactly(authStore2.getCurrentUser(), TIER_2.TIER_2);
    });
    const items30 = [EditMessageStore];
    const items31 = [id];
    const tmp2Result105 = tmp2(tmp3[60]);
    const stateFromStores12 = tmp2Result105.useStateFromStores(items30, () => EditMessageStore.getEditingMessageId(id), items31);
    const items32 = [PendingReplyStore];
    const items33 = [id];
    const tmp2Result106 = tmp2(tmp3[60]);
    const stateFromStores13 = tmp2Result106.useStateFromStores(items32, () => {
      const pendingReply = PendingReplyStore.getPendingReply(id);
      id = undefined;
      if (pendingReply != null) {
        id = pendingReply.message.id;
      }
      return id;
    }, items33);
    const items34 = [ReadStateStore];
    const items35 = [id];
    const tmp2Result107 = tmp2(tmp3[60]);
    const stateFromStores14 = tmp2Result107.useStateFromStores(items34, () => ReadStateStore.getOldestUnreadMessageId(id), items35);
    const items36 = [GuildVerificationStore];
    const items37 = [guildId];
    const tmp2Result108 = tmp2(tmp3[60]);
    const stateFromStores15 = tmp2Result108.useStateFromStores(items36, () => {
      const canChatInGuildResult = null != guildId && GuildVerificationStore.canChatInGuild(tmp);
      return canChatInGuildResult;
    }, items37);
    const items38 = [PermissionStore];
    const items39 = [channel];
    const tmp2Result109 = tmp2(tmp3[60]);
    const stateFromStores16 = tmp2Result109.useStateFromStores(items38, () => PermissionStore.can(constants2.SEND_MESSAGES, channel), items39);
    const items40 = [VoiceStateStore];
    const items41 = [stateFromStores2];
    const tmp61 = stateFromStores(tmp3[74])(id);
    const tmp2Result110 = tmp2(tmp3[60]);
    const stateFromStores17 = tmp2Result110.useStateFromStores(items40, () => VoiceStateStore.getUserVoiceChannelId(internalBinaryWrite3, stateFromStores2), items41);
    const items42 = [RTCConnectionStore];
    const tmp2Result111 = tmp2(tmp3[60]);
    const stateFromStores18 = tmp2Result111.useStateFromStores(items42, () => channelId.getChannelId(), []);
    const items43 = [ReferencedMessageStore];
    const items44 = [channel];
    const tmp2Result112 = tmp2(tmp3[60]);
    const stateFromStores19 = tmp2Result112.useStateFromStores(items43, () => {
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
    }, items44);
    const items45 = [GiftCodeStore];
    const tmp2Result113 = tmp2(tmp3[60]);
    const stateFromStoresObject2 = tmp2Result113.useStateFromStoresObject(items45, () => {
      const obj = { resolvingGiftCodes: GiftCodeStore.getResolvingCodes(), resolvedGiftCodes: GiftCodeStore.getResolvedCodes(), acceptingGiftCodes: GiftCodeStore.getAcceptingCodes() };
      return obj;
    }, []);
    ({ resolvingGiftCodes, resolvedGiftCodes, acceptingGiftCodes } = stateFromStoresObject2);
    const items46 = [ChannelRTCStore];
    const items47 = [id];
    const tmp2Result114 = tmp2(tmp3[60]);
    const stateFromStores20 = tmp2Result114.useStateFromStores(items46, () => ChannelRTCStore.getParticipants(id).length, items47);
    const items48 = [UploadStore];
    const items49 = [id];
    const tmp2Result115 = tmp2(tmp3[60]);
    const stateFromStores21 = tmp2Result115.useStateFromStores(items48, () => UploadStore.getFiles(id), items49);
    const items50 = [ReferencedMessageStore];
    const items51 = [id];
    const tmp2Result116 = tmp2(tmp3[60]);
    const stateFromStores22 = tmp2Result116.useStateFromStores(items50, () => ReferencedMessageStore.getReplyIdsForChannel(id), items51);
    const items52 = [stateFromStores2];
    const tmp2Result117 = tmp2(tmp3[60]);
    const stateFromStoresObject3 = tmp2Result117.useStateFromStoresObject(items52, () => ({ useReducedMotion: stateFromStores2.useReducedMotion, roleStyle: stateFromStores2.roleStyle, officialMessageStyle: stateFromStores2.officialMessageStyle, saturation: stateFromStores2.saturation, displayNameStylesEnabled: stateFromStores2.displayNameStylesEnabled }), []);
    ({ useReducedMotion, roleStyle, officialMessageStyle, saturation, displayNameStylesEnabled } = stateFromStoresObject3);
    const items53 = [ThreadMessageStore];
    const items54 = [id];
    const tmp2Result118 = tmp2(tmp3[60]);
    const stateFromStores23 = tmp2Result118.useStateFromStores(items53, () => ThreadMessageStore.getChannelThreadsVersion(id), items54);
    const items55 = [InteractionStore];
    const tmp2Result119 = tmp2(tmp3[60]);
    const stateFromStoresObject4 = tmp2Result119.useStateFromStoresObject(items55, () => messageInteractionStates.getMessageInteractionStates());
    const items56 = [LocalInteractionComponentStateStore];
    const tmp2Result120 = tmp2(tmp3[60]);
    [tmp74, tmp75] = guildId(tmp2Result120.useStateFromStores(items56, f102095, [], tmp2(tmp3[75]).isVersionEqual), 2);
    guildId(tmp2Result120.useStateFromStores(items56, f102095, [], tmp2(tmp3[75]).isVersionEqual), 2);
    const items57 = [ExperimentStore];
    const tmp2Result121 = tmp2(tmp3[60]);
    let stateFromStores24 = tmp2Result121.useStateFromStores(items57, () => hasLoadedExperiments.hasLoadedExperiments);
    const tmp2Result122 = tmp2(tmp3[76]);
    const isSpamMessageRequest = tmp2Result122.useIsSpamMessageRequest(channel.id);
    let tmp79 = null != stateFromStores;
    const tmp2Result123 = tmp2(tmp3[77]);
    const isMessageRequest = tmp2Result123.useIsMessageRequest(channel.id);
    const tmp27 = guildId;
    const tmp30 = InviteStore;
    const tmp59 = PermissionStore;
    const tmp62 = VoiceStateStore;
    if (tmp79) {
      tmp79 = stateFromStores.ready || stateFromStores.cached;
    }
    const items58 = [GuildScheduledEventStore];
    const tmp81 = null != stateFromStores && stateFromStores.cached;
    const tmp82 = null != stateFromStores && stateFromStores.ready && !stateFromStores.loadingMore;
    const tmp2Result124 = tmp2(tmp3[60]);
    const stateFromStores25 = tmp2Result124.useStateFromStores(items58, () => rsvpVersion.getRsvpVersion());
    const items59 = [GuildAutomodMessageStore];
    const tmp2Result125 = tmp2(tmp3[60]);
    const stateFromStores26 = tmp2Result125.useStateFromStores(items59, () => messagesVersion.getMessagesVersion());
    const items60 = [GuildMemberStore];
    const tmp2Result126 = tmp2(tmp3[60]);
    const stateFromStores27 = tmp2Result126.useStateFromStores(items60, () => communicationDisabledVersion.getCommunicationDisabledVersion());
    const items61 = [GuildMemberStore];
    const items62 = [guildId, stateFromStores];
    const tmp2Result127 = tmp2(tmp3[60]);
    const stateFromStoresObject5 = tmp2Result127.useStateFromStoresObject(items61, () => {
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
    }, items62);
    const items63 = [tmp59];
    const tmp2Result128 = tmp2(tmp3[60]);
    const stateFromStores28 = tmp2Result128.useStateFromStores(items63, () => PermissionStore.can(constants2.MODERATE_MEMBERS, stateFromStores1));
    let id1;
    const useCurrentUserCommunicationDisabled = tmp2(tmp3[79]).useCurrentUserCommunicationDisabled;
    tmp2(tmp3[79]);
    if (stateFromStores1 != null) {
      id1 = stateFromStores1.id;
    }
    const items64 = [LocaleStore];
    const tmp90 = tmp27(useCurrentUserCommunicationDisabled(id1), 2)[1];
    const tmp2Result130 = tmp2(tmp3[60]);
    const stateFromStores29 = tmp2Result130.useStateFromStores(items64, () => locale.locale);
    const tmp2Result131 = tmp2(tmp3[80]);
    const isPaymentsBlocked = tmp2Result131.useIsPaymentsBlocked();
    const items65 = [JoinedThreadsStore];
    const tmp2Result132 = tmp2(tmp3[60]);
    const stateFromStores30 = tmp2Result132.useStateFromStores(items65, () => {
      const hasJoinedResult = channel.isForumPost() && JoinedThreadsStore.hasJoined(id);
      return hasJoinedResult;
    });
    const items66 = [MediaPostSharePromptStore];
    const tmp2Result133 = tmp2(tmp3[60]);
    const stateFromStores31 = tmp2Result133.useStateFromStores(items66, () => MediaPostSharePromptStore.shouldDisplayPrompt(id));
    const items67 = [PushFeedbackStore];
    const tmp2Result134 = tmp2(tmp3[60]);
    const stateFromStores32 = tmp2Result134.useStateFromStores(items67, () => eligible.isEligible());
    const items68 = [stateFromStoresArray9];
    const tmp2Result135 = tmp2(tmp3[60]);
    const stateFromStores33 = tmp2Result135.useStateFromStores(items68, () => stateFromStoresArray9.getLazyCacheStatus());
    const tmp2Result136 = tmp2(tmp3[81]);
    const messageJumpAndroidKeyboardHeight = tmp2Result136.useMessageJumpAndroidKeyboardHeight();
    const tmp98 = stateFromStores(tmp3[82])();
    const tmp2Result137 = tmp2(tmp3[83]);
    channelSummariesExperiment = tmp2Result137.useChannelSummariesExperiment(channel);
    const items69 = [SummaryStore];
    const items70 = [channelSummariesExperiment, channel.id];
    const tmp2Result138 = tmp2(tmp3[60]);
    const stateFromStores34 = tmp2Result138.useStateFromStores(items69, () => {
      let selectedSummaryResult = null;
      if (channelSummariesExperiment) {
        selectedSummaryResult = SummaryStore.selectedSummary(channel.id);
      }
      return selectedSummaryResult;
    }, items70);
    const items71 = [channel.id, , , , ];
    ({ hasMoreAfter: arr75[1], hasMoreBefore: arr75[2], length: arr75[3], ready: arr75[4] } = stateFromStores);
    const tmp101 = stateFromStores(tmp3[84])(channel.id);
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
    }, items71);
    const tmp2Result139 = tmp2(tmp3[86]);
    const shouldTrackAnnouncementMessageViews = tmp2Result139.useShouldTrackAnnouncementMessageViews({ guild: stateFromStores1, channel, messages: stateFromStores, isMessagesReady: tmp79 });
    const tmp2Result140 = tmp2(tmp3[86]);
    const shouldTrackRichPresenceInviteEmbedViews = tmp2Result140.useShouldTrackRichPresenceInviteEmbedViews({ messages: stateFromStores, isMessagesReady: tmp79 });
    const tmp2Result141 = tmp2(tmp3[86]);
    const shouldTrackOfficialMessageViews = tmp2Result141.useShouldTrackOfficialMessageViews({ guild: stateFromStores1, messages: stateFromStores, isMessagesReady: tmp79 });
    const tmp2Result142 = tmp2(tmp3[86]);
    const shouldTrackVoiceInviteEmbedViews = tmp2Result142.useShouldTrackVoiceInviteEmbedViews({ messages: stateFromStores, isMessagesReady: tmp79 });
    const tmp2Result143 = tmp2(tmp3[87]);
    const shouldDisplaySpoilerObscurity = tmp2Result143.useShouldDisplaySpoilerObscurity(channel);
    const items72 = [id, guildId];
    const tmp2Result144 = tmp2(tmp3[88]);
    const isAgeVerified = tmp2Result144.useIsAgeVerified();
    const effect2 = obj6.useEffect(() => {
      let obj = stateFromStores(id[89]);
      obj.handleChannelSelect();
      return () => {
        const obj = stateFromStores(id[89]);
        obj.handleChannelSelect();
      };
    }, items72);
    const tmp2Result145 = tmp2(tmp3[90]);
    const shouldDisableInteractiveComponents = tmp2Result145.useShouldDisableInteractiveComponents(channel.id);
    items73 = [];
    const tmp111 = closure_29(channel.id);
    let item = stateFromStores.forEach((messageReference) => {
      messageReference = messageReference.messageReference;
      let message_id;
      if (messageReference != null) {
        message_id = messageReference.message_id;
      }
      if (null != message_id) {
        items73.push(message_id);
      }
    });
    const items74 = [ExplicitMediaStore];
    const items75 = [id];
    const tmp113 = closure_30(items73);
    const tmp2Result146 = tmp2(tmp3[60]);
    const stateFromStores35 = tmp2Result146.useStateFromStores(items74, () => ExplicitMediaStore.getChannelFpInfo(id), items75);
    const items76 = [FamilyCenterPendingConnectionStore];
    const tmp2Result147 = tmp2(tmp3[60]);
    const stateFromStores36 = tmp2Result147.useStateFromStores(items76, () => pendingConnection.getPendingConnection());
    const tmp116 = stateFromStores(tmp3[91])();
    ({ unloadedContentEntryMessageIds, unloadableContentEntryMessageIds } = stateFromStores(tmp3[92])(stateFromStores));
    stateFromStores(tmp3[92])(stateFromStores);
    const items77 = [UserStore];
    const tmp2Result148 = tmp2(tmp3[60]);
    const stateFromStores37 = tmp2Result148.useStateFromStores(items77, () => {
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
    const items78 = [BasicGuildStore];
    const tmp2Result149 = tmp2(tmp3[60]);
    const stateFromStores38 = tmp2Result149.useStateFromStores(items78, () => version.getVersion());
    const tmp2Result150 = tmp2(tmp3[93]);
    const colorStore = tmp2Result150.useColorStore((palette) => Object.keys(palette.palette).length);
    const items79 = [EmojiStore];
    const tmp2Result151 = tmp2(tmp3[60]);
    const stateFromStores39 = tmp2Result151.useStateFromStores(items79, () => EmojiStore.getGuildEmoji(guildId));
    const items80 = [tmp62];
    const items81 = [guildId];
    const tmp2Result152 = tmp2(tmp3[60]);
    const stateFromStores40 = tmp2Result152.useStateFromStores(items80, () => {
      if (null == guildId) {
        return null;
      } else {
        const voiceStates = VoiceStateStore.getVoiceStates(tmp);
        const obj = messages_MessagesUtils;
        return obj.getVoiceStateChannelSummaryFromVoiceStates(voiceStates);
      }
    }, items81);
    const items82 = [SortedVoiceStateStore, VoiceChannelStartTimeStore, tmp30, ChannelStore];
    const tmp2Result153 = tmp2(tmp3[60]);
    const stateFromStoresObject6 = tmp2Result153.useStateFromStoresObject(items82, () => {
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
          let obj4 = channel(id[94]);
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
    const items83 = [SessionsStore];
    const tmp2Result154 = tmp2(tmp3[60]);
    stateFromStoresArray9 = tmp2Result154.useStateFromStoresArray(items83, () => {
      const items = [...closure_1_53.getRemoteActivities(), ...closure_1_53.getHiddenActivities()];
      return items.filter(channel(id[64]).isNotNullish);
    });
    const items84 = [ActivityLauncherStore];
    const tmp2Result155 = tmp2(tmp3[60]);
    const stateFromStoresObject7 = tmp2Result155.useStateFromStoresObject(items84, () => stateFromStoresArray9.reduce((acc, application_id) => {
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
    const items85 = [AuthorizedAppsStore];
    const tmp2Result156 = tmp2(tmp3[60]);
    const stateFromStoresArray10 = tmp2Result156.useStateFromStoresArray(items85, () => {
      const items = [authStore.getNewestTokens(), authStore.getApplicationFetchStateVersion()];
      return items;
    }, []);
    const items86 = [UserStore];
    const tmp2Result157 = tmp2(tmp3[60]);
    const stateFromStores41 = tmp2Result157.useStateFromStores(items86, () => {
      const currentUser = authStore2.getCurrentUser();
      let displayNameStyles;
      if (currentUser != null) {
        displayNameStyles = currentUser.displayNameStyles;
      }
      return displayNameStyles;
    });
    const tmp2Result158 = tmp2(tmp3[95]);
    const socialLayerStorefrontEmbedData = tmp2Result158.useSocialLayerStorefrontEmbedData(stateFromStores);
    const obj3 = { profile: tmp2(tmp3[97]).Profiles.Messages, children: items87 };
    const tmp129 = stateFromStores(tmp3[96])(stateFromStores);
    const tmp26Result = stateFromStores(tmp3[97]);
    let isThreadResult = channel.isThread();
    const tmp130 = closure_69;
    if (isThreadResult) {
      isThreadResult = closure_68(tmp26(tmp3[98]), { absolute: true });
    }
    items87 = [isThreadResult, ];
    let obj4 = { ref, theme: stateFromStores3, saturation, isStaff: stateFromStores37, animateEmoji: setting5, animateStickers: setting6, containerWidth: tmp116, gifAutoPlay: setting7, timestampHourCycle: setting8, inlineAttachmentMedia: setting, inlineEmbedMedia: setting1, renderEmbeds: setting2, renderReactions: setting3, developerMode: setting4, roleStyle, officialMessageStyle, guildId, currentUserId: stateFromStores2, channelId: id, isMessagesReady: tmp79, isMessagesCached: tmp81, isMessagesAckable: tmp82, isMessageRequest, isSpamMessageRequest, messageAuthorActivities: stateFromStoresObject, invites: stateFromStores4, appDirectoryEmbedApplications, invalidAppDirectoryEmbedApplicationIds, invalidApplicationIds: stateFromStoresArray, applicationAssetFetchingIds: stateFromStoresArray1, messages: stateFromStores, messagesWithActivitiesLaunching: stateFromStoresArray6, activityInstanceIds: stateFromStoresArray3, activityParticipants: stateFromStoresArray5, activityInstancePresenceDetails: stateFromStoresArray4, appDirectoryEmbedApplicationFetchStates, mediaPostPreviewEmbeds: stateFromStores5, guildTemplates: stateFromStores6, gameOrganizationInvites: stateFromStores8, gameOrganizationApplicationConfigs: stateFromStores7, joinedGameOrganizationGuildIds: stateFromStoresArray7, pendingGameOrganizationJoinFlowCodes: stateFromStores9, userProfileEmbedUsers: tmp47, buildOverrides: stateFromStores10, fetchingSkuIds: stateFromStoresArray2, socialLayerStorefrontEmbedData, conjureProjectLinkEmbeds: tmp129, experimentEmbeds: codedLinksExperimentEmbeds, quests, isFetchingCurrentQuests, editingMessageId: stateFromStores12, replyingMessageId: stateFromStores13, oldestUnreadMessageId: stateFromStores14, canChat: stateFromStores15, canSendMessages: stateFromStores16, isCallActive: tmp61, voiceStatePrivateChannelId: stateFromStores17, currentClientVoiceChannelId: stateFromStores18, voiceStateChannelIdSummaryForGuild: stateFromStores40, resolvingGiftCodes, resolvedGiftCodes, acceptingGiftCodes, participantsLength: stateFromStores20, uploads: stateFromStores21, repliedIds: stateFromStores22, useReducedMotion, displayNameStylesEnabled, channelThreadsVersion: stateFromStores23, rsvpVersion: stateFromStores25, failedMessagesVersion: stateFromStores26, communicationDisabledVersion: stateFromStores27, messageAuthorMembers: stateFromStoresObject5, forwardGuildsVersion: stateFromStores38, interactionStates: stateFromStoresObject4, interactionComponentStates: tmp74, interactionComponentStatesVersion: tmp75, hasLoadedExperiments: stateFromStores24, guildSystemChannelFlags: systemChannelFlags, currentUserCommunicationDisabled: tmp90, renderCommunicationDisabled: stateFromStores28, userSettingsLocale: stateFromStores29, paymentsBlocked: isPaymentsBlocked, isFollowingForumPost: stateFromStores30, showMediaPostSharePrompt: stateFromStores31, showPushFeedback: stateFromStores32, cacheStoreLoaded: "initializing" !== stateFromStores33, androidKeyboardHeight: messageJumpAndroidKeyboardHeight, selectedSummary: stateFromStores34, selectedConversation: tmp101, keyboardType: tmp98, shouldTrackAnnouncementMessageViews, shouldTrackRichPresenceInviteEmbedViews, shouldTrackOfficialMessageViews, shouldTrackVoiceInviteEmbedViews, shouldObscureSpoiler: shouldDisplaySpoilerObscurity, shouldDisableInteractiveComponents, channelPolls: tmp111, messageReferencePolls: tmp113, explicitMediaFalsePositiveInfo: stateFromStores35, familyCenterPendingConnection: stateFromStores36, threadStartingReferenceMessage: stateFromStores19, unloadedContentEntryMessageIds, unloadableContentEntryMessageIds, resolvedReferralTrialOfferIds: stateFromStoresArray8, referralTrialOfferId: id2, isPremiumTier2User: stateFromStores11, activityInviteMessageIds: tmp29, guildInviteColorsFetched: colorStore, isAgeVerified, guildEmojis: stateFromStores39, enableSwipeActions: isMessageSwipeActionsEnabled, selfActivities: stateFromStoresArray9, activityLaunchJoinStates: stateFromStoresObject7, authorizedAppsTokens: stateFromStoresArray10, currentUserDisplayNameStyles: stateFromStores41, voiceInviteDataByChannelId: stateFromStoresObject6, officialMessageColor };
    const tmp134 = closure_68;
    const tmp26Result2 = stateFromStores(tmp3[99]);
    if (stateFromStores24) {
      stateFromStores24 = tmp79;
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
    items87[1] = tmp134(tmp26Result2, obj4);
    return tmp130(tmp26Result, obj3);
  }
}
({ useChannelPollInteractions: closure_29, useMessagePollInteractions: closure_30 } = PollsInteractionStore);
({ ActivityActionTypes: closure_60, ChannelTypesSets: closure_61, ME: closure_62, MessageTypes: closure_63, Permissions: closure_64 } = Constants);
let closure_65 = GameOrganizationInviteConstants.GameOrganizationInviteStates;
({ PREMIUM_TIER_2_REFERRAL_TRIAL_ID: closure_66, PremiumTypes: closure_67 } = PremiumConstants);
({ jsx: closure_68, jsxs: closure_69 } = Fragment);
MessagesConnected.displayName = "MessagesConnected";
let result = size.fileFinishedImporting("modules/messages/native/Messages.tsx");

export default MessagesConnected;
