// Module ID: 10881
// Function ID: 10882
// Name: ChannelLongPressActionSheet
// Dependencies: [5, 19, 10882, 6097, 5254, 6330, 5253, 7784, 5250, 9992, 5311, 5305, 5262, 5330, 5577, 5340, 5302, 6265, 1392, 1071, 10883, 21, 8179, 2128, 9325, 1114, 10884, 5977, 6128, 8193, 6022, 10178, 10249, 10886, 6130, 5973, 10908, 4077, 10998, 1100, 10272, 6964, 11000, 11018, 4499, 11019, 5834, 11021, 11269, 11146, 11337, 10926, 11339, 7780, 5544, 7106, 11341, 8273, 11342, 11343, 11345, 11347, 11348, 11350, 7151, 7777, 11352, 9465, 7786, 7781, 11354, 8446, 6963, 11356, 11357, 6987, 6961, 11358, 14279, 5969, 8180, 11628, 8494, 14280, 14281, 14282, 14284, 7149, 6800, 10948, 6134, 9404, 11910, 7868, 6115, 7834, 7861, 11002, 504, 5257, 9294, 9315, 5226, 6920, 9458, 14287, 1189, 14288, 12027, 14289, 14307, 7905, 14312, 14313, 1456, 14315, 14316, 9926, 14323, 7876, 1634, 12028, 7878, 2]
// Exports: default

// Module 10881 (ChannelLongPressActionSheet)
import Fragment from "Fragment" /* 21 */;
import asyncRequire from "asyncRequire" /* 2128 */;
import StageChannelPermissions from "StageChannelPermissions" /* 5257 */;
import utils_ChannelUtils from "utils/ChannelUtils" /* 6920 */;
import ActionSheetRow2 from "ActionSheetRow" /* 7878 */;
import getChannelA11yLabelDefault from "getChannelA11yLabel" /* 9458 */;
import ChannelSafetyWarningsStore from "ChannelSafetyWarningsStore" /* 10882 */;
import ChannelDetailsConstants from "ChannelDetailsConstants" /* 10883 */;
import EmbeddedAppShimExperiment from "EmbeddedAppShimExperiment" /* 14315 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import ChannelSpoilerAgreeStore from "ChannelSpoilerAgreeStore" /* 6097 */;
import StageInstanceStore from "StageInstanceStore" /* 5254 */;
import ActiveThreadsStore from "ActiveThreadsStore" /* 6330 */;
import ChannelRecord from "ChannelRecord" /* 5253 */;
import CategoryCollapseStore from "CategoryCollapseStore" /* 7784 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import CollapsedVoiceChannelStore from "CollapsedVoiceChannelStore" /* 9992 */;
import GuildMemberStore from "GuildMemberStore" /* 5311 */;
import GuildRoleStore from "GuildRoleStore" /* 5305 */;
import GuildStore from "GuildStore" /* 5262 */;
import PermissionStore from "PermissionStore" /* 5330 */;
import ReadStateStore from "ReadStateStore" /* 5577 */;
import RelationshipStore from "RelationshipStore" /* 5340 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5302 */;
import UserGuildSettingsStore from "UserGuildSettingsStore" /* 6265 */;
import UserStore from "UserStore" /* 1392 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let c1, closure_1, paths;

let c10;
let c9;
let closure_12;
let closure_25;
let closure_26;
let closure_27;
let closure_28;
let closure_29;
let closure_30;
let closure_31;
let closure_32;
let closure_33;
let unpackModuleId;
function handleVoiceOrStageChannelConnectPress() {
  return obj(...arguments);
}
let obj = function _handleVoiceOrStageChannelConnectPress() {
  obj = _asyncToGenerator(async (arg0) => {
    const guildStageVoice = arg0;
    let c2 = 0;
    let c3 = 0;
    return (async (arg0, value) => {
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          c3 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              return { value, done: true };
            } else {
              closure_1 = tmp;
              const isGuildStageVoiceResult = guildStageVoice.isGuildStageVoice();
              const tmp19 = asyncRequire;
              if (isGuildStageVoiceResult) {
                c2 = 2;
                c3 = 1;
                const obj4 = { value: tmp19(dependencyMap[22], dependencyMap.paths), done: false };
                return obj4;
              } else {
                c2 = 1;
                c3 = 1;
                const obj5 = { value: tmp19(dependencyMap[24], dependencyMap.paths), done: false };
                return obj5;
              }
            }
          } else {
            if (1 === tmp4) {
              if (arg0 === 1) {
                c3 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 3;
                return { value, done: true };
              } else {
                value.openGuildVoiceModal(guildStageVoice, "Channel List");
              }
            } else if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              return { value, done: true };
            } else {
              value.connectAndOpen(guildStageVoice);
            }
            c3 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp11) {
          c3 = 3;
          throw tmp11;
        }
      }
    })();
  });
  return obj(...arguments);
};
function ChannelLongPressActionSheetConnected(channel) {
  let ActionSheet;
  let CopyIcon;
  let canConnect;
  let canCreateInstantInvite;
  let canEditChannel;
  let canManageChannel;
  let canModerateStage;
  let constants3;
  let constants4;
  let constants5;
  let constants6;
  let currentUser;
  let currentlySelectedChannelId;
  let header;
  let intl10;
  let intl13;
  let intl15;
  let intl16;
  let intl17;
  let intl18;
  let intl19;
  let intl2;
  let intl20;
  let intl28;
  let intl29;
  let intl3;
  let intl32;
  let intl33;
  let intl34;
  let intl35;
  let intl36;
  let intl39;
  let intl4;
  let intl41;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let intl9;
  let isOptedIn;
  let isParentOptedIn;
  let isPinned;
  let items17;
  let items18;
  let items20;
  let items21;
  let obj59;
  let tmp29;
  let tmp30;
  let tmp5Result32;
  channel = channel.channel;
  const onClose = channel.onClose;
  let guildId;
  let setting;
  let locked;
  let isConjureChannelCandidate;
  let frameId;
  let items16;
  let tmp = onClose;
  let tmp2 = guildId;
  let tmp3 = onClose(guildId[95]);
  const analyticsLocations = tmp3(onClose(guildId[96]).CHANNEL_LONG_PRESS_MENU).analyticsLocations;
  guildId = channel.getGuildId();
  const tmp5 = channel;
  obj = channel(guildId[97]);
  const isFavoritesGuildSelected = obj.useIsFavoritesGuildSelected();
  let obj2 = channel(guildId[98]);
  const items = [GuildStore];
  const stateFromStores = obj2.useStateFromStores(items, () => GuildStore.getGuild(guildId));
  let obj3 = channel(guildId[98]);
  const items1 = [PermissionStore];
  const stateFromStoresObject = obj3.useStateFromStoresObject(items1, () => {
    let canResult1;
    let canResult = PermissionStore.can(constants.MANAGE_CHANNELS, channel);
    const obj2 = { canManageChannel: canResult, canEditChannel: canResult1, canCreateInstantInvite: PermissionStore.can(constants.CREATE_INSTANT_INVITE, channel), canConnect: PermissionStore.can(constants.CONNECT, channel), canModerateStage: PermissionStore.can(StageChannelPermissions.MODERATE_STAGE_CHANNEL_PERMISSIONS, channel) };
    canResult1 = PermissionStore.can(channel.accessPermissions, channel);
    if (canResult1) {
      if (!canResult) {
        canResult = obj.can(tmp.MANAGE_ROLES, tmp2);
      }
      if (!canResult) {
        canResult = obj.can(tmp.MANAGE_WEBHOOKS, tmp2);
      }
      canResult1 = canResult;
    }
    return obj2;
  });
  ({ canManageChannel, canCreateInstantInvite, canConnect, canEditChannel, canModerateStage } = stateFromStoresObject);
  let tmp10 = channel(guildId[100]);
  const useOptInEnabledForGuild = tmp10.useOptInEnabledForGuild;
  const tmp7 = GuildStore;
  if (guildId == null) {
    guildId = closure_31;
  }
  const optInEnabledForGuild = useOptInEnabledForGuild(guildId);
  const items2 = [UserGuildSettingsStore];
  const tmp5Result = tmp5(tmp2[98]);
  const stateFromStoresObject1 = tmp5Result.useStateFromStoresObject(items2, () => {
    let isFavorite;
    let tmp;
    obj = { isOptedIn: UserGuildSettingsStore.isChannelOptedIn(guildId, channel.id), isParentOptedIn: null != channel.parent_id && UserGuildSettingsStore.isChannelOptedIn(tmp, channel.parent_id), isPinned: isFavorite(tmp, channel.id) };
    tmp = guildId;
    isFavorite = obj2.isFavorite;
    null != channel.parent_id && UserGuildSettingsStore.isChannelOptedIn(tmp, channel.parent_id);
    if (tmp == null) {
      tmp = closure_33;
    }
    return obj;
  });
  ({ isOptedIn, isPinned, isParentOptedIn } = stateFromStoresObject1);
  const items3 = [UserGuildSettingsStore];
  const tmp5Result17 = tmp5(tmp2[98]);
  const stateFromStores1 = tmp5Result17.useStateFromStores(items3, () => UserGuildSettingsStore.isChannelMuted(guildId, channel.id));
  const items4 = [ReadStateStore];
  const tmp5Result18 = tmp5(tmp2[98]);
  const stateFromStores2 = tmp5Result18.useStateFromStores(items4, () => ReadStateStore.hasUnreadOrMentions(channel.id));
  const tmp5Result19 = tmp5(tmp2[63]);
  const canMarkChannelUnread = tmp5Result19.useCanMarkChannelUnread(channel);
  const items5 = [items16];
  const tmp5Result20 = tmp5(tmp2[98]);
  const stateFromStores3 = tmp5Result20.useStateFromStores(items5, () => {
    const hasThreadsForChannelResult = null != guildId && ActiveThreadsStore.hasThreadsForChannel(tmp, channel.id);
    return hasThreadsForChannelResult;
  });
  const items6 = [CategoryCollapseStore];
  const tmp5Result21 = tmp5(tmp2[98]);
  const stateFromStores4 = tmp5Result21.useStateFromStores(items6, () => CategoryCollapseStore.isCollapsed(channel.parent_id));
  const items7 = [CollapsedVoiceChannelStore];
  const tmp5Result22 = tmp5(tmp2[98]);
  const stateFromStores5 = tmp5Result22.useStateFromStores(items7, () => CollapsedVoiceChannelStore.isCollapsed(channel.id));
  const items8 = [frameId];
  const tmp5Result23 = tmp5(tmp2[98]);
  const stateFromStores6 = tmp5Result23.useStateFromStores(items8, () => StageInstanceStore.isLive(channel.id));
  let tmpResult = tmp(tmp2[30]);
  const tmpResultResult = tmpResult(channel, channel.isPrivate());
  const tmp23 = tmp(tmp2[101])(channel);
  const DeveloperMode = tmp5(tmp2[102]).DeveloperMode;
  setting = DeveloperMode.useSetting();
  const tmp25 = channel.isGuildVocal() && !canConnect;
  locked = tmp25;
  const items9 = [ChannelStore, GuildMemberStore, GuildRoleStore, tmp7, RelationshipStore, UserStore];
  const items10 = [channel, stateFromStores, tmp25];
  const tmp5Result24 = tmp5(tmp2[98]);
  const stateFromStoresObject2 = tmp5Result24.useStateFromStoresObject(items9, () => {
    let rulesChannelId;
    obj = { locked, isRulesChannel: rulesChannelId === channel.id };
    rulesChannelId = undefined;
    const getChannelIconComponent = utils_ChannelUtils.getChannelIconComponent;
    utils_ChannelUtils;
    if (stateFromStores != null) {
      rulesChannelId = stateFromStores.rulesChannelId;
    }
    const obj2 = { ChannelIcon: getChannelIconComponent(channel, obj), channelLabel: getChannelA11yLabelDefault({ channel }) };
    return obj2;
  }, items10);
  const channelLabel = stateFromStoresObject2.channelLabel;
  const tmp12 = UserGuildSettingsStore;
  const tmp26 = UserStore;
  if (null != stateFromStores) {
    let combined = channelLabel;
    if (tmp25) {
      let intl = tmp5(tmp2[25]).intl;
      const string = intl.string;
      const isGuildStageVoiceResult = channel.isGuildStageVoice();
      const t = tmp5(tmp2[25]).t;
      const _HermesInternal = HermesInternal;
      let str = ", ";
      combined = "" + channelLabel + ", " + string(isGuildStageVoiceResult ? t.pKZ4I8 : t.aa0FYn);
    }
    const GuildIconWithChannelType = tmp5(tmp2[105]).GuildIconWithChannelType;
    tmp30 = <GuildIconWithChannelType aria-label={combined} guild={stateFromStores} channel={channel} size={tmp5(tmp2[105]).GuildIconWithChannelTypeSizes.LARGE_48} IconComponent={tmp28} />;
    tmp29 = jsx;
  } else {
    tmp29 = jsx;
    const Avatar = tmp5(tmp2[106]).Avatar;
    tmp30 = <Avatar size={tmp5(tmp2[106]).AvatarSizes.LARGE} channel={channel} />;
  }
  const items11 = [tmp26];
  const tmp5Result25 = tmp5(tmp2[98]);
  const stateFromStores7 = tmp5Result25.useStateFromStores(items11, () => currentUser.getCurrentUser());
  const items12 = [tmp12];
  const tmp35 = null != stateFromStores7 && channel.isOwner(stateFromStores7.id);
  const tmp5Result26 = tmp5(tmp2[98]);
  const stateFromStores8 = tmp5Result26.useStateFromStores(items12, () => UserGuildSettingsStore.isMessagesFavorite(channel.id));
  const tmp5Result27 = tmp5(tmp2[107]);
  const inappropriateConversationsTiers = tmp5Result27.useInappropriateConversationsTiers(channel);
  let isTier1;
  if (inappropriateConversationsTiers != null) {
    isTier1 = inappropriateConversationsTiers.isTier1;
  }
  let tmp39 = null != isTier1;
  if (tmp39) {
    let isTier11;
    if (inappropriateConversationsTiers != null) {
      isTier11 = inappropriateConversationsTiers.isTier1;
    }
    tmp39 = !isTier11;
  }
  let isTier2;
  if (inappropriateConversationsTiers != null) {
    isTier2 = inappropriateConversationsTiers.isTier2;
  }
  let tmp42 = null != isTier2;
  if (tmp42) {
    let isTier21;
    if (inappropriateConversationsTiers != null) {
      isTier21 = inappropriateConversationsTiers.isTier2;
    }
    tmp42 = !isTier21;
  }
  const items13 = [isConjureChannelCandidate];
  const tmp5Result28 = tmp5(tmp2[98]);
  const stateFromStores9 = tmp5Result28.useStateFromStores(items13, () => ChannelSpoilerAgreeStore.didAgree(channel.id));
  const tmp45 = tmp(tmp2[108])(channel);
  const tmp46 = tmp(tmp2[109])(channel);
  const tmp47 = tmp(tmp2[110])(channel);
  let isFavorites;
  if (tmp47 != null) {
    isFavorites = tmp47.isFavorites;
  }
  let tmp49 = null;
  if (true === isFavorites) {
    const destinations = tmp47.destinations;
    tmp49 = null;
    if (destinations.some((disabled) => !disabled.disabled)) {
      tmp49 = tmp47;
    }
  }
  const tmp5Result29 = tmp5(tmp2[111]);
  isConjureChannelCandidate = tmp5Result29.useIsConjureChannelCandidate(channel, "ChannelLongPressActionSheet");
  let tmp52 = null;
  const tmpResult2 = tmp(tmp2[112]);
  if (isConjureChannelCandidate) {
    tmp52 = channel;
  }
  const tmpResult1Result = tmpResult2(tmp52);
  const tmp54 = tmp(tmp2[113])(channel);
  frameId = tmp54.frameId;
  const userMuted = tmp54.userMuted;
  const useStateFromStores = tmp5(tmp2[98]).useStateFromStores;
  const items14 = [];
  tmp5(tmp2[98]);
  items14[0] = tmp5(tmp2[114]).ApexExperimentStore;
  const items15 = [isConjureChannelCandidate, frameId];
  const stateFromStores10 = useStateFromStores(items14, () => {
    let tmp = isConjureChannelCandidate && null != frameId;
    if (tmp) {
      obj = EmbeddedAppShimExperiment;
      tmp = 2 === obj.getEmbeddedAppShimVersion("ChannelLongPressActionSheet");
    }
    return tmp;
  }, items15);
  const tmp57 = tmp(tmp2[116])(channel, isConjureChannelCandidate, onClose);
  let tmp59 = null != tmpResult1Result;
  const useIsConjureMobileEnabled = tmp5(tmp2[117]).useIsConjureMobileEnabled;
  tmp5(tmp2[117]);
  if (!tmp59) {
    tmp59 = null != tmp57.remixProject;
  }
  const isConjureMobileEnabled = useIsConjureMobileEnabled(tmp59, "ChannelLongPressActionSheet");
  const tmp61 = tmp(tmp2[118])(channel, "ChannelLongPressActionSheet");
  let isStaffResult;
  if (stateFromStores7 != null) {
    isStaffResult = stateFromStores7.isStaff();
  }
  let tmp63 = null;
  if (isConjureMobileEnabled) {
    tmp63 = null;
    if (!tmp57.hasEditButton) {
      let id;
      if (tmpResult1Result != null) {
        id = tmpResult1Result.id;
      }
      if (id == null) {
        id = null;
      }
      tmp63 = id;
    }
  }
  let remixProject = null;
  if (isConjureMobileEnabled) {
    remixProject = null;
    if (!tmp57.hasCopyButton) {
      remixProject = tmp57.remixProject;
    }
  }
  let tmp66 = null;
  if (stateFromStores10) {
    tmp66 = userMuted;
  }
  let closure_6 = tmp49;
  id = tmp63;
  const guildId1 = channel.getGuildId();
  const obj6 = { sectionKey: "dm", buttons: [] };
  if (channel.isDM()) {
    let buttons = obj6.buttons;
    const push = buttons.push;
    const obj7 = {
      label: intl2.string(tmp5(tmp2[25]).t.LYju5J),
      IconComponent: tmp5(tmp2[26]).UserCircleIcon,
      onPress() {
          obj = { userId: channel.getRecipientId(), channelId: channel.id, sourceAnalyticsLocations: analyticsLocations };
          const tmp = onClose(guildId[27]);
          tmp(obj);
        }
    };
    intl2 = tmp5(tmp2[25]).intl;
    push(obj7);
    if (!isFavoritesGuildSelected) {
      const buttons1 = obj6.buttons;
      const push2 = buttons1.push;
      const obj8 = {
        label: intl3.string(tmp5(tmp2[25]).t.jsvgc3),
        IconComponent: tmp5(tmp2[28]).UserMinusIcon,
        onPress() {
              obj = onClose(guildId[29]);
              obj.closePrivateChannel(channel.id, currentlySelectedChannelId.getCurrentlySelectedChannelId() === channel.id);
            }
      };
      intl3 = tmp5(tmp2[25]).intl;
      push2(obj8);
    }
  }
  const obj9 = { sectionKey: "gdm", buttons: [] };
  const obj10 = { sectionKey: "gdm-destructive", buttons: [] };
  if (channel.isGroupDM()) {
    if (!isFavoritesGuildSelected) {
      const buttons2 = obj10.buttons;
      const push3 = buttons2.push;
      const obj11 = {
        label: intl4.string(tmp5(tmp2[25]).t["26C4oi"]),
        IconComponent: tmp5(tmp2[28]).UserMinusIcon,
        isDestructive: true,
        onPress() {
              let intl5;
              let intl6;
              let user;
              obj = channel(guildId[30]);
              const channelName = obj.computeChannelName(channel, currentUser, RelationshipStore);
              const intl = channel(guildId[25]).intl;
              const formatToPlainStringResult = intl.formatToPlainString(channel(guildId[25]).t.hJ5Ap4, { name: channelName });
              const intl2 = channel(guildId[25]).intl;
              let formatResult1 = intl2.format(channel(guildId[25]).t.SSIVOu, { name: channelName });
              let formatToPlainStringResult1 = formatToPlainStringResult;
              intl2.format(channel(guildId[25]).t.SSIVOu, { name: channelName });
              if (channel.isManaged()) {
                const intl3 = tmp(tmp2[25]).intl;
                const obj2 = { name: channelName };
                formatToPlainStringResult1 = intl3.formatToPlainString(tmp(tmp2[25]).t.hVGjEW, obj2);
                const intl4 = tmp(tmp2[25]).intl;
                const obj3 = { name: channelName };
                formatResult1 = intl4.format(tmp(tmp2[25]).t.IK1Qvs, obj3);
              }
              const obj4 = {
                title: formatToPlainStringResult1,
                body: formatResult1,
                confirmText: intl5.string(channel(guildId[25]).t.p89ACt),
                cancelText: intl6.string(channel(guildId[25]).t.gm1Vej),
                onConfirm(arg0) {
                  obj = stateFromStores1(isOptedIn[29]);
                  obj.closePrivateChannel(user.id, currentlySelectedChannelId.getCurrentlySelectedChannelId() === user.id, arg0);
                }
              };
              const openLeaveGroupDMConfirmationAlert = channel(guildId[31]).openLeaveGroupDMConfirmationAlert;
              channel(guildId[31]);
              intl5 = tmp(tmp2[25]).intl;
              intl6 = tmp(tmp2[25]).intl;
              const result = openLeaveGroupDMConfirmationAlert(obj4);
            }
      };
      intl4 = tmp5(tmp2[25]).intl;
      push3(obj11);
    }
    const buttons3 = obj9.buttons;
    const push4 = buttons3.push;
    const obj12 = {
      label: intl5.string(tmp5(tmp2[25]).t["1r5E+m"]),
      IconComponent: tmp5(tmp2[32]).PencilIcon,
      onPress() {
          obj = { channelId: channel.id };
          onClose(guildId[33])(obj);
        }
    };
    intl5 = tmp5(tmp2[25]).intl;
    push4(obj12);
    if (tmp35) {
      const buttons4 = obj9.buttons;
      const push5 = buttons4.push;
      const obj13 = {
        label: intl6.string(tmp5(tmp2[25]).t.OQ9MKu),
        IconComponent: tmp5(tmp2[34]).LinkIcon,
        onPress() {
              obj = onClose(guildId[35]);
              const obj2 = { channelId: channel.id };
              obj.pushLazy(channel(guildId[23])(guildId[36], guildId.paths), obj2);
            }
      };
      intl6 = tmp5(tmp2[25]).intl;
      push5(obj13);
    }
  }
  items16 = [];
  if (obj6.buttons.length > 0) {
    items16.push(obj6);
  }
  const tmp74 = isFavoritesGuildSelected && null != channel.guild_id && !channel.isCategory();
  if (tmp74) {
    const obj14 = { sectionKey: "go-to-server", buttons: items17 };
    const push6 = items16.push;
    const obj15 = {
      label: intl7.string(tmp(tmp2[37])["3KruG3"]),
      IconComponent: tmp5(tmp2[38]).ServerIcon,
      onPress() {
          obj = channel(guildId[39]);
          obj.transitionToGuild(channel.guild_id, channel.id);
        }
    };
    intl7 = tmp5(tmp2[25]).intl;
    items17 = [obj15];
    push6(obj14);
  }
  if (null != tmp46) {
    const obj16 = { sectionKey: "favorites-add-to-category", buttons: items18 };
    const push7 = items16.push;
    items18 = [{ label: tmp46.label, IconComponent: tmp5(tmp2[40]).PlusLargeIcon, onPress: tmp46.perform }];
    const obj17 = { label: tmp46.label, IconComponent: tmp5(tmp2[40]).PlusLargeIcon, onPress: tmp46.perform };
    push7(obj16);
  }
  const items19 = [];
  if (null != tmp49) {
    const push8 = items19.push;
    const obj18 = {
      label: tmp49.label,
      IconComponent: tmp5(tmp2[41]).FolderIcon,
      onPress() {
          onClose(guildId[42])(channel.id, closure_6);
        }
    };
    push8(obj18);
  }
  const tmp78 = tmp(tmp2[43])(tmp45);
  if (null != tmp78) {
    items19.push(tmp78);
  }
  if (items19.length > 0) {
    const obj19 = { sectionKey: "favorites", buttons: items19 };
    items16.push(obj19);
  }
  const obj20 = { sectionKey: "conjure", buttons: [] };
  const tmp81 = null != remixProject && null != guildId1;
  if (tmp81) {
    const buttons5 = obj20.buttons;
    const push9 = buttons5.push;
    const obj21 = {
      label: intl8.string(tmp(tmp2[44]).XWgAfc),
      IconComponent: tmp5(tmp2[45]).PaperPlusIcon,
      onPress() {
          const tmp = channel(guildId[46]);
          const showActionSheet = tmp.showActionSheet;
          obj = { key: channel(guildId[47]).CONJURE_REMIX_SHEET_KEY, content: null };
          showActionSheet(obj);
        }
    };
    intl8 = tmp5(tmp2[25]).intl;
    push9(obj21);
  }
  const tmp83 = null != tmp63 && null != guildId1;
  if (tmp83) {
    const buttons6 = obj20.buttons;
    const push10 = buttons6.push;
    const obj22 = {
      label: intl9.string(tmp(tmp2[44]).jMMrDM),
      IconComponent: tmp5(tmp2[49]).MagicWandIcon,
      onPress() {
          onClose(guildId[48])(id);
        }
    };
    intl9 = tmp5(tmp2[25]).intl;
    push10(obj22);
  }
  if (obj20.buttons.length > 0) {
    items16.push(obj20);
  }
  const obj23 = { sectionKey: "channel-actions", buttons: [] };
  if (canCreateInstantInvite) {
    canCreateInstantInvite = channel.type !== constants.GUILD_CATEGORY;
  }
  if (canCreateInstantInvite) {
    const buttons7 = obj23.buttons;
    const push11 = buttons7.push;
    const obj24 = {
      label: intl10.string(tmp5(tmp2[25]).t.VINpSK),
      IconComponent: tmp5(tmp2[50]).GroupPlusIcon,
      onPress() {
          obj = channel(guildId[51]);
          const obj2 = { source: constants5.CONTEXT_MENU };
          const result = obj.showInstantInviteActionSheet(channel, obj2);
        }
    };
    intl10 = tmp5(tmp2[25]).intl;
    push11(obj24);
  }
  const tmp88 = isFavoritesGuildSelected || null == guildId1 || channel.isThread();
  if (!tmp88) {
    if (!channel.isCategory()) {
      let string2Result;
      const buttons8 = obj23.buttons;
      const push12 = buttons8.push;
      const intl11 = tmp5(tmp2[25]).intl;
      const string2 = intl11.string;
      const t2 = tmp5(tmp2[25]).t;
      if (isPinned) {
        string2Result = string2(t2.M5PWSf);
      } else {
        string2Result = string2(t2.RMpwZu);
      }
      const obj25 = {
        label: string2Result,
        IconComponent: tmp5(tmp2[52]).PinIcon,
        onPress() {
              obj = channel(guildId[53]);
              const obj2 = { section: constants3.CHANNEL_ACTION_SHEET };
              obj.setIsFavorite(guildId1, channel.id, !isPinned, obj2);
              const tmp = channel;
              const tmp2 = guildId;
              const tmp3 = guildId1;
              const tmp4 = channel;
              if (!isPinned) {
                const tmpResult = tmp(tmp2[54]);
                const rootNavigationRef = tmpResult.getRootNavigationRef();
                if (null != rootNavigationRef) {
                  let params;
                  const currentRoute = rootNavigationRef.getCurrentRoute();
                  let name;
                  if (currentRoute != null) {
                    name = currentRoute.name;
                  }
                  const currentRoute1 = rootNavigationRef.getCurrentRoute();
                  if (currentRoute1 != null) {
                    params = currentRoute1.params;
                  }
                  let tmp10 = "guilds" === name;
                  if (tmp10) {
                    guildId = undefined;
                    if (params != null) {
                      guildId = params.guildId;
                    }
                    tmp10 = guildId === tmp3;
                  }
                  if (tmp10) {
                    const obj3 = { jumpToChannelId: tmp4.id };
                    rootNavigationRef.setParams(obj3);
                  }
                }
              }
            }
      };
      push12(obj25);
    }
    if (optInEnabledForGuild) {
      const buttons9 = obj23.buttons;
      const push13 = buttons9.push;
      const obj26 = { label: null, IconComponent: null, onPress: null };
      const intl12 = tmp5(tmp2[25]).intl;
      const string3 = intl12.string;
      const t3 = tmp5(tmp2[25]).t;
      if (isParentOptedIn) {
        obj26.label = string3(t3.jNphKT);
        obj26.IconComponent = tmp5(tmp2[55]).XSmallIcon;
        obj26.onPress = function onPress() {
          if (null != channel.parent_id) {
            obj = channel(guildId[53]);
            const obj2 = { section: constants3.CHANNEL_ACTION_SHEET };
            obj.setOptInChannel(guildId1, tmp.parent_id, false, obj2);
          }
        };
        push13(obj26);
      } else {
        let string3Result;
        let PlusLargeIcon;
        if (isOptedIn) {
          string3Result = string3(t3["3zySTA"]);
        } else {
          string3Result = string3(t3["9mysCh"]);
        }
        obj26.label = string3Result;
        if (isOptedIn) {
          PlusLargeIcon = tmp5(tmp2[55]).XSmallIcon;
        } else {
          PlusLargeIcon = tmp5(tmp2[40]).PlusLargeIcon;
        }
        obj26.IconComponent = PlusLargeIcon;
        obj26.onPress = function onPress() {
          obj = channel(guildId[53]);
          const obj2 = { section: constants3.CHANNEL_ACTION_SHEET };
          obj.setOptInChannel(guildId1, channel.id, !isOptedIn, obj2);
        };
        push13(obj26);
      }
    }
  }
  const isForumLikeChannelResult = closure_9(channel.type) || closure_10(channel.type) || channel.isForumLikeChannel();
  if (isForumLikeChannelResult) {
    const buttons10 = obj23.buttons;
    const push14 = buttons10.push;
    const obj27 = {
      label: intl13.string(tmp5(tmp2[25]).t.WqhZss),
      IconComponent: tmp5(tmp2[34]).LinkIcon,
      isDestructive: false,
      onPress() {
          obj = channel(guildId[56]);
          const result = obj.copyGuildChannelOrThreadLink(channel.guild_id, channel.id);
        }
    };
    intl13 = tmp5(tmp2[25]).intl;
    push14(obj27);
  }
  const tmp98 = !isFavoritesGuildSelected && channel.isPrivate();
  if (tmp98) {
    let string4Result;
    const buttons11 = obj23.buttons;
    const push15 = buttons11.push;
    const intl14 = tmp5(tmp2[25]).intl;
    const string4 = intl14.string;
    const t4 = tmp5(tmp2[25]).t;
    if (stateFromStores8) {
      string4Result = string4(t4.vDYmad);
    } else {
      string4Result = string4(t4["uKw3A+"]);
    }
    const obj28 = {
      label: string4Result,
      IconComponent: tmp5(tmp2[52]).PinIcon,
      onPress() {
          obj = channel(guildId[53]);
          obj.setMessagesFavorite(channel.id, !stateFromStores8);
        }
    };
    push15(obj28);
  }
  const obj29 = { sectionKey: "safety-warning-tooling", buttons: [] };
  if (tmp39) {
    const buttons12 = obj29.buttons;
    const push16 = buttons12.push;
    const obj30 = {
      label: intl15.string(tmp5(tmp2[25]).t.EuzCET),
      IconComponent: tmp5(tmp2[57]).WarningIcon,
      onPress() {
          obj = channel(guildId[58]);
          const result = obj.markAsInappropriateConversation(channel.id, analyticsLocations.INAPPROPRIATE_CONVERSATION_TIER_1);
        }
    };
    intl15 = tmp5(tmp2[25]).intl;
    push16(obj30);
  }
  if (tmp42) {
    const buttons13 = obj29.buttons;
    const push17 = buttons13.push;
    const obj31 = {
      label: intl16.string(tmp5(tmp2[25]).t["tBw/1i"]),
      IconComponent: tmp5(tmp2[57]).WarningIcon,
      onPress() {
          obj = channel(guildId[58]);
          const result = obj.markAsInappropriateConversation(channel.id, analyticsLocations.INAPPROPRIATE_CONVERSATION_TIER_2);
        }
    };
    intl16 = tmp5(tmp2[25]).intl;
    push17(obj31);
  }
  if (obj29.buttons.length > 0) {
    items16.push(obj29);
  }
  if (true === isStaffResult) {
    if (setting) {
      if (channel.isDM()) {
        const obj32 = { sectionKey: "message-request", buttons: [] };
        if (true !== channel.isMessageRequest) {
          const buttons14 = obj32.buttons;
          const push18 = buttons14.push;
          const obj33 = {
            label: intl17.string(tmp5(tmp2[25]).t.L6623r),
            IconComponent: tmp5(tmp2[59]).InboxIcon,
            onPress() {
                      obj = channel(guildId[60]);
                      obj.markAsMessageRequest(channel.id);
                    }
          };
          intl17 = tmp5(tmp2[25]).intl;
          push18(obj33);
        }
        const buttons15 = obj32.buttons;
        const push19 = buttons15.push;
        const obj34 = {
          label: intl18.string(tmp5(tmp2[25]).t["85YWlY"]),
          IconComponent: tmp5(tmp2[59]).InboxIcon,
          onPress() {
                  obj = channel(guildId[60]);
                  const result = obj.clearMessageRequestState(channel.id);
                }
        };
        intl18 = tmp5(tmp2[25]).intl;
        push19(obj34);
        if (obj32.buttons.length > 0) {
          items16.push(obj32);
        }
      }
    }
  }
  if (obj23.buttons.length > 0) {
    items16.push(obj23);
  }
  const obj35 = { sectionKey: "notifications", buttons: [] };
  const tmp108 = closure_11(channel.type) || channel.isCategory() || channel.isForumLikeChannel();
  if (tmp108) {
    const MarkChannelUnreadExperiment = tmp5(tmp2[61]).MarkChannelUnreadExperiment;
    if (MarkChannelUnreadExperiment.getConfig({ location: "channel_action_sheet" }).enabled) {
      if (!stateFromStores2) {
        if (canMarkChannelUnread) {
          const buttons16 = obj35.buttons;
          const push20 = buttons16.push;
          const obj36 = {
            label: intl19.string(tmp5(tmp2[25]).t.RpE9k7),
            IconComponent: tmp5(tmp2[62]).ChatMarkUnreadIcon,
            onPress() {
                      onClose(guildId[63])(channel.id);
                    }
          };
          intl19 = tmp5(tmp2[25]).intl;
          push20(obj36);
        }
      }
    }
    const buttons17 = obj35.buttons;
    const push21 = buttons17.push;
    const obj37 = {
      label: intl20.string(tmp5(tmp2[25]).t.e6RscS),
      IconComponent: tmp5(tmp2[64]).EyeIcon,
      onPress() {
          obj = channel(guildId[65]);
          const obj2 = { section: constants3.CHANNEL_ACTION_SHEET, object: constants2.MARK_CHANNEL_AS_READ_BUTTON, objectType: constants.ACK_MANUAL };
          obj.ackChannel(channel, obj2);
        }
    };
    intl20 = tmp5(tmp2[25]).intl;
    push21(obj37);
  }
  if (!closure_12(channel.type)) {
    let formatToPlainStringResult;
    const tmp117 = closure_9(channel.type) || channel.isCategory() || channel.isGuildStageVoice() || channel.isForumLikeChannel();
    if (tmp117) {
      const buttons18 = obj35.buttons;
      const push24 = buttons18.push;
      const obj38 = {
        label: intl28.string(tmp5(tmp2[25]).t.h850Ss),
        IconComponent: tmp5(tmp2[70]).ChannelNotificationIcon,
        disableColor: true,
        onPress() {
              obj = onClose(guildId[71]);
              obj.setSection(constants4.NOTIFICATIONS);
              const obj2 = onClose(guildId[71]);
              obj2.open(channel.id);
            }
      };
      intl28 = tmp5(tmp2[25]).intl;
      push24(obj38);
    }
    if (obj35.buttons.length > 0) {
      items16.push(obj35);
    }
    const obj39 = { sectionKey: "threads", buttons: [] };
    const tmp120 = channel.isThread() || channel.isForumLikeChannel() || !stateFromStores3 || tmp23;
    if (!tmp120) {
      const buttons19 = obj39.buttons;
      const push25 = buttons19.push;
      const obj40 = {
        label: intl29.string(tmp5(tmp2[25]).t.B2panI),
        IconComponent: tmp5(tmp2[72]).ThreadIcon,
        onPress() {
              onClose(guildId[73])(channel);
            }
      };
      intl29 = tmp5(tmp2[25]).intl;
      push25(obj40);
    }
    if (obj39.buttons.length > 0) {
      items16.push(obj39);
    }
    const obj41 = { sectionKey: "voice", buttons: [] };
    const tmp124 = closure_10(channel.type) && !stateFromStores4;
    if (tmp124) {
      let string6Result;
      const buttons20 = obj41.buttons;
      const push26 = buttons20.push;
      const intl30 = tmp5(tmp2[25]).intl;
      const string6 = intl30.string;
      const t6 = tmp5(tmp2[25]).t;
      if (stateFromStores5) {
        string6Result = string6(t6.JYF2Oa);
      } else {
        string6Result = string6(t6.LxzNiu);
      }
      const obj42 = {
        label: string6Result,
        IconComponent: tmp5(tmp2[26]).UserCircleIcon,
        onPress() {
              obj = onClose(guildId[74]);
              obj.update(channel.id);
            }
      };
      push26(obj42);
    }
    if (channel.isGuildVocal()) {
      const buttons21 = obj41.buttons;
      const push27 = buttons21.push;
      const obj43 = { label: null, IconComponent: null, onPress: null };
      const isGuildStageVoiceResult1 = channel.isGuildStageVoice();
      const intl31 = tmp5(tmp2[25]).intl;
      const string7 = intl31.string;
      const t7 = tmp5(tmp2[25]).t;
      if (isGuildStageVoiceResult1) {
        obj43.label = string7(t7["7vb2cc"]);
        obj43.IconComponent = tmp5(tmp2[75]).StageIcon;
        obj43.onPress = function onPress() {
          handleVoiceOrStageChannelConnectPress(channel);
        };
        push27(obj43);
        const buttons22 = obj41.buttons;
        const push28 = buttons22.push;
        const obj44 = {
          label: intl32.string(tmp5(tmp2[25]).t.ZXxLQg),
          IconComponent: tmp5(tmp2[76]).ChatIcon,
          onPress() {
                  obj = onClose(guildId[46]);
                  obj.hideActionSheet();
                  const obj2 = onClose(guildId[35]);
                  const obj3 = { channel };
                  obj2.pushLazy(channel(guildId[23])(guildId[77], guildId.paths), obj3);
                  onClose(guildId[78])();
                }
        };
        intl32 = tmp5(tmp2[25]).intl;
        push28(obj44);
      } else {
        obj43.label = string7(t7.ZXxLQg);
        obj43.IconComponent = tmp5(tmp2[76]).ChatIcon;
        obj43.onPress = function onPress() {
          handleVoiceOrStageChannelConnectPress(channel);
          obj = onClose(guildId[79]);
          obj.updateChatOpen(channel.id, true);
          onClose(guildId[78])();
        };
        push27(obj43);
      }
    }
    const tmp131 = channel.isGuildStageVoice() && stateFromStores6 && canModerateStage;
    if (tmp131) {
      const buttons23 = obj41.buttons;
      const push29 = buttons23.push;
      const obj45 = {
        label: intl33.string(tmp5(tmp2[25]).t.saZaRb),
        IconComponent: tmp5(tmp2[55]).XSmallIcon,
        isDestructive: true,
        onPress() {
              return stateFromStores(function*(arg0, value) {
                let closure_0;
                if (paths === 2) {
                  paths = 3;
                  throw new TypeError("Generator functions may not be called on executing generators");
                } else if (tmp2 === 3) {
                  if (arg0 === 1) {
                    throw value;
                  } else if (arg0 === 2) {
                    const obj2 = { value, done: true };
                    return obj2;
                  } else {
                    return { value: "JSON", done: null };
                  }
                } else {
                  try {
                    paths = 2;
                    if (0 === c1) {
                      if (arg0 === 1) {
                        paths = 3;
                        throw value;
                      } else if (arg0 === 2) {
                        paths = 3;
                        const obj3 = { value, done: true };
                        return obj3;
                      } else {
                        c1 = 1;
                        paths = 1;
                        const obj4 = { value: tmp3(paths[23])(paths[80], paths.paths), done: false };
                        return obj4;
                      }
                    } else if (arg0 === 1) {
                      paths = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      paths = 3;
                      obj = { value, done: true };
                      return obj;
                    } else {
                      value.openEndStageModal(closure_128_0);
                      paths = 3;
                      return { value: "JSON", done: null };
                    }
                  } catch (tmp9) {
                    paths = 3;
                    throw tmp9;
                  }
                }
              })();
            }
      };
      intl33 = tmp5(tmp2[25]).intl;
      push29(obj45);
    }
    const tmp133 = channel.isGuildStageVoice() && stateFromStores6 && canConnect;
    if (tmp133) {
      const buttons24 = obj41.buttons;
      const push30 = buttons24.push;
      const obj46 = {
        label: intl34.string(tmp5(tmp2[25]).t["+78Pfm"]),
        IconComponent: tmp5(tmp2[81]).FlagIcon,
        isDestructive: true,
        onPress() {
              obj = channel(guildId[82]);
              const result = obj.showReportModalForStageChannel(channel);
            }
      };
      intl34 = tmp5(tmp2[25]).intl;
      push30(obj46);
    }
    if (obj41.buttons.length > 0) {
      items16.push(obj41);
    }
    if (channel.type === constants.GUILD_APP) {
      if (null != channel.application_id) {
        const obj47 = { sectionKey: "app-channel", buttons: items20 };
        const obj48 = {
          label: intl41.string(tmp5(tmp2[25]).t.ZXxLQg),
          IconComponent: tmp5(tmp2[76]).ChatIcon,
          onPress() {
                  onClose(guildId[83])(channel);
                  onClose(guildId[78])();
                }
        };
        intl41 = tmp5(tmp2[25]).intl;
        items20 = [obj48];
        const tmp137 = null != frameId && null != tmp66;
        if (tmp137) {
          const buttons25 = obj47.buttons;
          buttons25.push(tmp(tmp2[84])(frameId, tmp66));
        }
        if (null != frameId) {
          const buttons26 = obj47.buttons;
          const push31 = buttons26.push;
          const obj49 = {
            label: intl35.string(tmp5(tmp2[25]).t.VkMnR2),
            IconComponent: tmp5(tmp2[85]).DoorExitIcon,
            onPress() {
                      onClose(guildId[86])(frameId);
                    }
          };
          intl35 = tmp5(tmp2[25]).intl;
          push31(obj49);
        }
        items16.push(obj47);
      }
    }
    if (channel.isSpoilerChannel()) {
      if (stateFromStores9) {
        const obj50 = { sectionKey: "spoiler", buttons: [] };
        const buttons27 = obj50.buttons;
        const push32 = buttons27.push;
        const obj51 = {
          label: intl36.string(tmp5(tmp2[25]).t.ix2UVZ),
          IconComponent: tmp5(tmp2[87]).EyeSlashIcon,
          onPress() {
                  obj = onClose(guildId[88]);
                  obj.clearSpoilerAgree(channel.id);
                }
        };
        intl36 = tmp5(tmp2[25]).intl;
        push32(obj51);
        items16.push(obj50);
      }
    }
    const obj52 = { sectionKey: "admin-actions", buttons: [] };
    if (canEditChannel) {
      let string8Result;
      const buttons28 = obj52.buttons;
      const push33 = buttons28.push;
      const isCategoryResult = channel.isCategory();
      const intl37 = tmp5(tmp2[25]).intl;
      const string8 = intl37.string;
      const t8 = tmp5(tmp2[25]).t;
      if (isCategoryResult) {
        string8Result = string8(t8.zdPFs9);
      } else {
        string8Result = string8(t8["3gUsJb"]);
      }
      const obj53 = {
        label: string8Result,
        IconComponent: tmp5(tmp2[89]).SettingsIcon,
        onPress() {
              obj = onClose(guildId[71]);
              obj.setSection(constants4.OVERVIEW);
              const obj2 = onClose(guildId[71]);
              obj2.open(channel.id);
            }
      };
      push33(obj53);
    }
    if (canManageChannel) {
      canManageChannel = closure_9(channel.type) || channel.isForumLikeChannel() || channel.isGuildVoice() || channel.isCategory();
      closure_9(channel.type) || channel.isForumLikeChannel() || channel.isGuildVoice() || channel.isCategory();
    }
    if (canManageChannel) {
      let string9Result;
      const buttons29 = obj52.buttons;
      const push34 = buttons29.push;
      const isCategoryResult1 = channel.isCategory();
      const intl38 = tmp5(tmp2[25]).intl;
      const string9 = intl38.string;
      const t9 = tmp5(tmp2[25]).t;
      if (isCategoryResult1) {
        string9Result = string9(t9["fUYU+j"]);
      } else {
        string9Result = string9(t9.dEaPc4);
      }
      const obj54 = {
        label: string9Result,
        IconComponent: CopyIcon,
        onPress() {
              const open = onClose(guildId[91]).open;
              let type;
              onClose(guildId[91]);
              if (!channel.isCategory()) {
                type = obj.type;
              }
              guildId = obj.getGuildId();
              id = undefined;
              const tmp4 = channel.isCategory() ? channel.id : channel.parent_id;
              if (!channel.isCategory()) {
                id = obj.id;
              }
              open(type, guildId, tmp4, id);
            }
      };
      if (channel.isCategory()) {
        CopyIcon = tmp5(tmp2[40]).PlusLargeIcon;
      } else {
        CopyIcon = tmp5(tmp2[90]).CopyIcon;
      }
      push34(obj54);
    }
    if (setting) {
      const buttons30 = obj52.buttons;
      const push35 = buttons30.push;
      const obj55 = {
        label: intl39.string(tmp5(tmp2[25]).t.gFHI3k),
        IconComponent: tmp5(tmp2[92]).IdIcon,
        onPress() {
              obj = channel(guildId[93]);
              obj.copy(channel.id);
              const obj2 = channel(guildId[94]);
              obj2.presentIdCopied();
            }
      };
      intl39 = tmp5(tmp2[25]).intl;
      push35(obj55);
    }
    if (obj52.buttons.length > 0) {
      items16.push(obj52);
    }
    if (obj9.buttons.length > 0) {
      items16.push(obj9);
    }
    if (obj10.buttons.length > 0) {
      items16.push(obj10);
    }
    if (null != tmp61) {
      const obj56 = { sectionKey: "report-call", buttons: items21 };
      items21 = [tmp61];
      items16.push(obj56);
    }
    if (channel.isGroupDM()) {
      const intl40 = tmp5(tmp2[25]).intl;
      const obj57 = { members: channel.recipients.length + 1 };
      formatToPlainStringResult = intl40.formatToPlainString(tmp5(tmp2[25]).t.ABMKx3, obj57);
    }
    const items22 = [items16.length, setting, onClose];
    const effect = setting.useEffect(() => {
      const tmp = 0 !== items16.length || setting;
      if (!tmp) {
        onClose();
      }
    }, items22);
    const obj58 = { value: analyticsLocations, children: tmp29(ActionSheet, obj59) };
    const AnalyticsLocationProvider = tmp5(tmp2[95]).AnalyticsLocationProvider;
    obj59 = {
      showGradient: true,
      startExpanded: tmp5Result32.isMetaQuest(),
      handleDisabled: null,
      header,
      children: items16.map((buttons) => {
          buttons = buttons.buttons;
          const Group = ActionSheetRow2.ActionSheetRow.Group;
          return <Group key={arg0.sectionKey} hasIcons>{buttons.map((onPress, index) => {
            let IconComponent;
            let disableColor;
            let iconStyle;
            let label;
            let trailing;
            onPress = onPress.onPress;
            let str = "default";
            ({ label, IconComponent, iconStyle, trailing, disableColor } = onPress);
            if (onPress.isDestructive) {
              str = "danger";
            }
            obj = {
              variant: str,
              label,
              icon: closure_1_35(channel(guildId[122]).ActionSheetRow.Icon, { IconComponent, style: iconStyle, disableColor }),
              trailing,
              onPress() {
                if (onPress != null) {
                  tmp();
                }
                onClose();
              }
            };
            const ActionSheetRow = channel(guildId[122]).ActionSheetRow;
            return closure_1_35(ActionSheetRow, obj, index);
          })}</Group>;
        })
    };
    ActionSheet = tmp5(tmp2[119]).ActionSheet;
    ({ hasCover: obj74.handleDisabled, header } = tmp57);
    tmp5Result32 = tmp5(tmp2[120]);
    if (header == null) {
      const obj60 = { icon: tmp30, title: tmpResultResult, subtitle: formatToPlainStringResult };
      header = tmp29(tmp5(tmp2[121]).ActionSheetIconHeader, obj60);
    }
    return tmp29(AnalyticsLocationProvider, obj58);
  }
  const intl21 = tmp5(tmp2[25]).intl;
  const string5 = intl21.string;
  const t5 = tmp5(tmp2[25]).t;
  if (stateFromStores1) {
    let stringResult;
    const string5Result = string5(t5.OYefme);
    if (channel.isCategory()) {
      const intl27 = tmp5(tmp2[25]).intl;
      stringResult = intl27.string(tmp5(tmp2[25]).t.olaBeG);
    } else {
      if (!channel.isDM()) {
        if (!channel.isGroupDM()) {
          stringResult = string5Result;
          if (channel.isThread()) {
            const intl25 = tmp5(tmp2[25]).intl;
            stringResult = intl25.string(tmp5(tmp2[25]).t["Cq/TzF"]);
          }
        }
      }
      const intl26 = tmp5(tmp2[25]).intl;
      stringResult = intl26.string(tmp5(tmp2[25]).t["s5/5fm"]);
    }
    const buttons31 = obj35.buttons;
    const push23 = buttons31.push;
    const obj61 = {
      label: stringResult,
      IconComponent: tmp5(tmp2[67]).BellIcon,
      onPress() {
          let NotificationLabel;
          let obj2;
          const tmp = onClose(guildId[68]);
          const updateChannelOverrideSettings = tmp.updateChannelOverrideSettings;
          obj = { guildId: channel.getGuildId(), channelId: channel.id, settings: obj2, label: NotificationLabel.muted(!stateFromStores1) };
          obj2 = { muted: !stateFromStores1 };
          NotificationLabel = channel(guildId[69]).NotificationLabel;
          const result = updateChannelOverrideSettings(obj);
        }
    };
    push23(obj61);
  } else {
    let stringResult1;
    const string5Result1 = string5(t5.tbeRRJ);
    if (channel.isCategory()) {
      const intl24 = tmp5(tmp2[25]).intl;
      stringResult1 = intl24.string(tmp5(tmp2[25]).t.pNMCg2);
    } else {
      if (!channel.isDM()) {
        if (!channel.isGroupDM()) {
          stringResult1 = string5Result1;
          if (channel.isThread()) {
            const intl22 = tmp5(tmp2[25]).intl;
            stringResult1 = intl22.string(tmp5(tmp2[25]).t.bUUd8q);
          }
        }
      }
      const intl23 = tmp5(tmp2[25]).intl;
      stringResult1 = intl23.string(tmp5(tmp2[25]).t.LO3kaK);
    }
    const buttons32 = obj35.buttons;
    const push22 = buttons32.push;
    const obj62 = {
      label: stringResult1,
      IconComponent: tmp5(tmp2[66]).BellSlashIcon,
      onPress() {
          obj = channel(guildId[54]);
          const rootNavigationRef = obj.getRootNavigationRef();
          const tmp = null != rootNavigationRef && rootNavigationRef.isReady();
          if (tmp) {
            const obj2 = { channelId: channel.id, initialRouteName: constants6.MUTE, source: "channel-long-press-sheet" };
            rootNavigationRef.navigate("sidebar", obj2);
          }
        }
    };
    push22(obj62);
  }
}
const SafetyWarningTypes = ChannelSafetyWarningsStore.SafetyWarningTypes;
({ isGuildTextChannelType: c9, isGuildVocalChannelType: c10, isReadableType: unpackModuleId, isTextChannel: closure_12 } = ChannelRecord);
({ AnalyticsObjectTypes: closure_25, AnalyticsObjects: closure_26, AnalyticsSections: closure_27, ChannelSettingsSections: closure_28, ChannelTypes: closure_29, InstantInviteSources: closure_30, NULL_STRING_GUILD_ID: closure_31, Permissions: closure_32, ZERO_STRING_GUILD_ID: closure_33 } = Constants);
let closure_34 = ChannelDetailsConstants.ChannelDetailsNavigatorScreens;
const jsx = Fragment.jsx;
let result = size.fileFinishedImporting("modules/channel/native/ChannelLongPressActionSheet.tsx");

export default function ChannelLongPressActionSheet(arg0) {
  let onClose;
  ({ channelId: require, onClose } = arg0);
  let stateFromStores;
  const items = [ChannelStore];
  obj = require("get initialized");
  stateFromStores = obj.useStateFromStores(items, () => ChannelStore.getChannel(require));
  const items1 = [stateFromStores, onClose];
  const effect = react.useEffect(() => {
    if (null == stateFromStores) {
      onClose();
    }
  }, items1);
  let tmp3 = null;
  if (null != stateFromStores) {
    tmp3 = <ChannelLongPressActionSheetConnected channel={stateFromStores} onClose={onClose} />;
  }
  return tmp3;
};
