// Module ID: 20894
// Function ID: 20895
// Name: GuildSettingsModalLanding
// Dependencies: [19, 5329, 5262, 5330, 1392, 18887, 9448, 1071, 21, 5785, 5398, 20895, 7022, 1114, 6138, 5335, 20896, 20161, 2771, 9710, 9450, 9065, 20898, 6130, 15351, 7113, 20899, 9724, 11405, 13972, 12603, 6979, 9431, 20900, 12609, 6817, 13023, 18235, 11658, 5916, 575, 1509, 504, 9447, 20902, 7917, 7944, 6115, 8422, 5924, 20197, 1419, 20903, 7575, 2]
// Exports: default

// Module 20894 (GuildSettingsModalLanding)
import intl9 from "intl" /* 1114 */;
import AvatarUtilsDefault from "AvatarUtils" /* 1419 */;
import _modDef2771 from "module_2771" /* 2771 */;
import PermissionUtilsAll from "PermissionUtils" /* 5335 */;
import AppAnalyticsUtilsDefault from "AppAnalyticsUtils" /* 5785 */;
import ToastUtils from "ToastUtils" /* 6115 */;
import ClipboardListIcon from "ClipboardListIcon" /* 6817 */;
import TableRow8 from "TableRow" /* 7022 */;
import TableRowGroup2 from "TableRowGroup" /* 7113 */;
import ShieldUserIcon from "ShieldUserIcon" /* 9431 */;
import GuildSettingsActionCreatorsDefault from "GuildSettingsActionCreators" /* 9447 */;
import ReactionIcon from "ReactionIcon" /* 9724 */;
import StickerIcon from "StickerIcon" /* 11405 */;
import StampIcon from "StampIcon" /* 12603 */;
import RobotIcon from "RobotIcon" /* 12609 */;
import HammerIcon from "HammerIcon" /* 13023 */;
import SoundboardIcon from "SoundboardIcon" /* 13972 */;
import AssetRegistryDefault from "AssetRegistry" /* 15351 */;
import SoundboardMobileCreationExperimentDefault from "SoundboardMobileCreationExperiment" /* 20899 */;
import ModerationIcon from "ModerationIcon" /* 20900 */;
import react from "react" /* 19 */;
import GuildChannelStore from "GuildChannelStore" /* 5329 */;
import GuildStore from "GuildStore" /* 5262 */;
import PermissionStore from "PermissionStore" /* 5330 */;
import UserStore from "UserStore" /* 1392 */;
import GuildSettingsModalChannelsStore from "GuildSettingsModalChannelsStore" /* 18887 */;
import GuildSettingsStore from "GuildSettingsStore" /* 9448 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let navigation;

let closure_12;
let closure_14;
let closure_15;
let closure_16;
let closure_17;
let map1;
let unpackModuleId;
function SettingsSection(guild) {
  let Icon;
  let Icon2;
  let Icon3;
  let Icon4;
  let Icon5;
  let Icon6;
  let Icon7;
  let canManageChannels;
  let canManageGuild;
  let canManageWebhooks;
  let canUnlinkChannelLobbies;
  let categories;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let isGuildAdmin;
  let obj10;
  let obj12;
  let obj14;
  let obj16;
  let obj3;
  let obj6;
  let obj8;
  guild = guild.guild;
  ({ isGuildAdmin, canManageGuild, canManageChannels, pushScreen: importDefault } = guild);
  ({ canManageWebhooks, canUnlinkChannelLobbies, categories } = guild);
  const obj = guild(20895);
  const linkedGameOrganizationExperimentEnabled = obj.useLinkedGameOrganizationExperimentEnabled(guild.id, "GuildSettingsModalLanding");
  const obj2 = {
    label: intl.string(guild(1114).t["/dp6yY"]),
    arrow: true,
    icon: closure_15(Icon, obj3),
    onPress() {
      return importDefault(constants.OVERVIEW);
    }
  };
  const TableRow = guild(7022).TableRow;
  intl = guild(1114).intl;
  obj3 = { IconComponent: guild(6138).CircleInformationIcon };
  Icon = guild(7022).TableRow.Icon;
  const items = [closure_15(TableRow, obj2, "overview")];
  const currentUser = UserStore.getCurrentUser();
  if (!canManageChannels) {
    let canManageACategoryResult = null != currentUser;
    if (canManageACategoryResult) {
      const obj4 = PermissionUtilsAll;
      canManageACategoryResult = obj4.canManageACategory(currentUser, guild, categories);
    }
    canManageChannels = canManageACategoryResult;
  }
  if (canManageChannels) {
    const obj5 = {
      label: intl2.string(guild(1114).t.OGiMXJ),
      arrow: true,
      icon: closure_15(Icon2, obj6),
      onPress() {
          guild = GuildSettingsModalChannelsStore.initGuild(guild.id);
          importDefault(constants.CHANNELS);
        }
    };
    const TableRow2 = tmp(7022).TableRow;
    intl2 = tmp(1114).intl;
    obj6 = { IconComponent: guild(20896).ChannelListIcon };
    Icon2 = tmp(7022).TableRow.Icon;
    items.push(closure_15(TableRow2, obj5, "channels"));
  }
  const tmp10 = canManageGuild || canManageWebhooks || canUnlinkChannelLobbies;
  if (tmp10) {
    const obj7 = {
      label: intl3.string(guild(1114).t.CIsNZw),
      arrow: true,
      icon: closure_15(Icon3, obj8),
      onPress() {
          return importDefault(constants.INTEGRATIONS);
        }
    };
    const TableRow3 = tmp(7022).TableRow;
    intl3 = tmp(1114).intl;
    obj8 = { IconComponent: guild(20161).PuzzlePieceIcon };
    Icon3 = tmp(7022).TableRow.Icon;
    items.push(closure_15(TableRow3, obj7, "integrations"));
  }
  const tmp12 = isGuildAdmin && linkedGameOrganizationExperimentEnabled;
  if (tmp12) {
    const obj9 = {
      label: intl4.string(_modDef2771.SwOlOR),
      arrow: true,
      badge: "beta",
      icon: closure_15(Icon4, obj10),
      onPress() {
          return importDefault(constants.LINKED_GAME_ORGANIZATION);
        }
    };
    const TableRow4 = tmp(7022).TableRow;
    intl4 = tmp(1114).intl;
    obj10 = { IconComponent: guild(9710).ExperimentalGameControllerLinkIcon };
    Icon4 = tmp(7022).TableRow.Icon;
    items.push(closure_15(TableRow4, obj9, "linked-game-organization"));
  }
  const tmpResult = guild(9450);
  if (tmpResult.canUseMobileServerTagSettings(guild.id)) {
    const obj11 = {
      label: intl5.string(guild(1114).t["2QmKZ2"]),
      arrow: true,
      icon: closure_15(Icon5, obj12),
      onPress() {
          return importDefault(constants.TAG);
        }
    };
    const TableRow5 = tmp(7022).TableRow;
    intl5 = tmp(1114).intl;
    obj12 = { IconComponent: guild(9065).TagIcon };
    Icon5 = tmp(7022).TableRow.Icon;
    items.push(closure_15(TableRow5, obj11, "server-tag"));
  }
  if (isGuildAdmin) {
    const tmpResult2 = guild(20898);
    isGuildAdmin = tmpResult2.canSeeVanityUrlSettings(guild);
  }
  if (isGuildAdmin) {
    const obj13 = {
      label: intl6.string(guild(1114).t["5XZKy/"]),
      arrow: true,
      icon: closure_15(Icon6, obj14),
      onPress() {
          return importDefault(constants.VANITY_URL);
        }
    };
    const TableRow6 = tmp(7022).TableRow;
    intl6 = tmp(1114).intl;
    obj14 = { IconComponent: guild(6130).LinkIcon };
    Icon6 = tmp(7022).TableRow.Icon;
    items.push(closure_15(TableRow6, obj13, "vanity"));
  }
  if (canManageGuild) {
    const obj15 = {
      label: intl7.string(guild(1114).t.KUw7Ss),
      arrow: true,
      icon: closure_15(Icon7, obj16),
      onPress() {
          return importDefault(constants.GUILD_TEMPLATES);
        }
    };
    const TableRow7 = tmp(7022).TableRow;
    intl7 = tmp(1114).intl;
    obj16 = { source: AssetRegistryDefault };
    Icon7 = tmp(7022).TableRow.Icon;
    items.push(closure_15(TableRow7, obj15, "guild-template"));
  }
  let tmp4Result = null;
  if (0 !== items.length) {
    const obj17 = { title: intl8.string(guild(1114).t["3D5yo/"]), hasIcons: true, children: items };
    const TableRowGroup = tmp(7113).TableRowGroup;
    intl8 = tmp(1114).intl;
    tmp4Result = tmp4(TableRowGroup, obj17);
  }
  return tmp4Result;
}
function ExpressionSection(arg0) {
  let Icon;
  let Icon2;
  let Icon3;
  let Icon4;
  let canConfigureOfficialMessages;
  let canManageGuildExpressions;
  let guildId;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let obj2;
  let obj4;
  let obj6;
  let obj8;
  ({ canManageGuildExpressions, pushScreen: require } = arg0);
  ({ guildId, canConfigureOfficialMessages } = arg0);
  SoundboardMobileCreationExperimentDefault;
  const items = [];
  if (canManageGuildExpressions) {
    const obj = {
      label: intl.string(intl9.t.sMOuuS),
      arrow: true,
      icon: closure_15(Icon, obj2),
      onPress() {
          return require(constants.EMOJI);
        }
    };
    const TableRow = TableRow8.TableRow;
    intl = intl9.intl;
    obj2 = { IconComponent: ReactionIcon.ReactionIcon };
    Icon = TableRow8.TableRow.Icon;
    items.push(closure_15(TableRow, obj, "emoji"));
    const obj3 = {
      label: intl2.string(intl9.t.R5nQkS),
      arrow: true,
      icon: closure_15(Icon2, obj4),
      onPress() {
          return require(constants.STICKERS);
        }
    };
    const TableRow2 = TableRow8.TableRow;
    intl2 = intl9.intl;
    obj4 = { IconComponent: StickerIcon.StickerIcon };
    Icon2 = TableRow8.TableRow.Icon;
    items.push(closure_15(TableRow2, obj3, "stickers"));
    if (tmp3) {
      const obj5 = {
        label: intl3.string(intl9.t.OWQNYr),
        arrow: true,
        badge: { type: "new", variant: "primary" },
        icon: closure_15(Icon3, obj6),
        onPress() {
              return require(constants.SOUNDBOARD);
            }
      };
      const TableRow3 = tmp5(7022).TableRow;
      intl3 = tmp5(1114).intl;
      obj6 = { IconComponent: SoundboardIcon.SoundboardIcon };
      Icon3 = tmp5(7022).TableRow.Icon;
      items.push(closure_15(TableRow3, obj5, "soundboard"));
    }
  }
  if (canConfigureOfficialMessages) {
    const obj7 = {
      label: intl4.string(intl9.t.xHEzFh),
      arrow: true,
      icon: closure_15(Icon4, obj8),
      onPress() {
          return require(constants.OFFICIAL_MESSAGES);
        }
    };
    const TableRow4 = TableRow8.TableRow;
    intl4 = intl9.intl;
    obj8 = { IconComponent: StampIcon.StampIcon };
    Icon4 = TableRow8.TableRow.Icon;
    items.push(closure_15(TableRow4, obj7, "official-messages"));
  }
  let tmp12 = null;
  if (0 !== items.length) {
    const obj9 = { title: intl5.string(intl9.t.m6lkGy), hasIcons: true, children: items };
    const TableRowGroup = TableRowGroup2.TableRowGroup;
    intl5 = intl9.intl;
    tmp12 = closure_15(TableRowGroup, obj9);
  }
  return tmp12;
}
function PeopleSection(pushScreen) {
  let Icon;
  let Icon2;
  let Icon3;
  let canManageGuild;
  let canManageRoles;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let obj2;
  let obj4;
  let obj6;
  pushScreen = pushScreen.pushScreen;
  ({ canManageGuild, canManageRoles } = pushScreen);
  const obj = {
    label: intl.string(pushScreen(1114).t["9Oq93m"]),
    arrow: true,
    icon: closure_15(Icon, obj2),
    onPress() {
      return pushScreen(constants.MEMBERS);
    }
  };
  const TableRow = pushScreen(7022).TableRow;
  intl = pushScreen(1114).intl;
  obj2 = { IconComponent: pushScreen(6979).GroupIcon };
  Icon = pushScreen(7022).TableRow.Icon;
  const items = [closure_15(TableRow, obj, "members")];
  if (canManageRoles) {
    const obj3 = {
      label: intl2.string(pushScreen(1114).t["LPJmL/"]),
      arrow: true,
      icon: closure_15(Icon2, obj4),
      onPress() {
          return pushScreen(constants.ROLES);
        }
    };
    const TableRow2 = tmp2(7022).TableRow;
    intl2 = tmp2(1114).intl;
    obj4 = { IconComponent: pushScreen(9431).ShieldUserIcon };
    Icon2 = tmp2(7022).TableRow.Icon;
    items.push(closure_15(TableRow2, obj3, "roles"));
  }
  if (canManageGuild) {
    const obj5 = {
      label: intl3.string(pushScreen(1114).t.ngRFjZ),
      arrow: true,
      icon: closure_15(Icon3, obj6),
      onPress() {
          return pushScreen(constants.INSTANT_INVITES);
        }
    };
    const TableRow3 = tmp2(7022).TableRow;
    intl3 = tmp2(1114).intl;
    obj6 = { IconComponent: pushScreen(6130).LinkIcon };
    Icon3 = tmp2(7022).TableRow.Icon;
    items.push(closure_15(TableRow3, obj5, "invites"));
  }
  const obj7 = { title: intl4.string(pushScreen(1114).t.bMAKMK), hasIcons: true, children: items };
  const TableRowGroup = tmp2(7113).TableRowGroup;
  intl4 = tmp2(1114).intl;
  return closure_15(TableRowGroup, obj7);
}
function ModerationSection(arg0) {
  let Icon;
  let Icon2;
  let Icon3;
  let Icon4;
  let Icon5;
  let canManageBans;
  let canManageGuild;
  let canViewAuditLog;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let obj10;
  let obj2;
  let obj4;
  let obj6;
  let obj8;
  ({ canManageGuild, canViewAuditLog, canManageBans, pushScreen: require } = arg0);
  const items = [];
  if (canManageGuild) {
    const obj = {
      label: intl.string(intl9.t["5tbTdV"]),
      arrow: true,
      icon: closure_15(Icon, obj2),
      onPress() {
          return require(constants.MODERATION);
        }
    };
    const TableRow = TableRow8.TableRow;
    intl = intl9.intl;
    obj2 = { IconComponent: ModerationIcon.ModerationIcon };
    Icon = TableRow8.TableRow.Icon;
    items.push(closure_15(TableRow, obj, "moderation"));
    const obj3 = {
      label: intl2.string(intl9.t.uRelgx),
      arrow: true,
      icon: closure_15(Icon2, obj4),
      onPress() {
          return require(constants.GUILD_AUTOMOD);
        }
    };
    const TableRow2 = TableRow8.TableRow;
    intl2 = intl9.intl;
    obj4 = { IconComponent: RobotIcon.RobotIcon };
    Icon2 = TableRow8.TableRow.Icon;
    items.push(closure_15(TableRow2, obj3, "automod"));
  }
  if (canViewAuditLog) {
    const obj5 = {
      label: intl3.string(intl9.t.SPWLyT),
      arrow: true,
      icon: closure_15(Icon3, obj6),
      onPress() {
          return require(constants.AUDIT_LOG);
        }
    };
    const TableRow3 = TableRow8.TableRow;
    intl3 = intl9.intl;
    obj6 = { IconComponent: ClipboardListIcon.ClipboardListIcon };
    Icon3 = TableRow8.TableRow.Icon;
    items.push(closure_15(TableRow3, obj5, "auditlogs"));
  }
  if (!canManageBans) {
    canManageBans = canViewAuditLog;
  }
  if (canManageBans) {
    const obj7 = {
      label: intl4.string(intl9.t.ZbeITS),
      arrow: true,
      icon: closure_15(Icon4, obj8),
      onPress() {
          return require(constants.BANS);
        }
    };
    const TableRow4 = TableRow8.TableRow;
    intl4 = intl9.intl;
    obj8 = { IconComponent: HammerIcon.HammerIcon };
    Icon4 = TableRow8.TableRow.Icon;
    items.push(closure_15(TableRow4, obj7, "bans"));
  }
  if (canManageGuild) {
    const obj9 = {
      label: intl5.string(intl9.t.Am9YHi),
      arrow: true,
      icon: closure_15(Icon5, obj10),
      onPress() {
          return require(constants.SECURITY);
        }
    };
    const TableRow5 = TableRow8.TableRow;
    intl5 = intl9.intl;
    obj10 = { IconComponent: ShieldUserIcon.ShieldUserIcon };
    Icon5 = TableRow8.TableRow.Icon;
    items.push(closure_15(TableRow5, obj9, "security"));
  }
  let tmp18 = null;
  if (0 !== items.length) {
    const obj11 = { title: intl6.string(intl9.t["5tbTdV"]), hasIcons: true, children: items };
    const TableRowGroup = TableRowGroup2.TableRowGroup;
    intl6 = intl9.intl;
    tmp18 = closure_15(TableRowGroup, obj11);
  }
  return tmp18;
}
function CommunitySection(pushScreen) {
  let Icon3;
  let canManageGuild;
  let canViewGuildAnalytics;
  let intl2;
  let intl3;
  let obj5;
  pushScreen = pushScreen.pushScreen;
  const features = pushScreen.guild.features;
  ({ canManageGuild, canViewGuildAnalytics } = pushScreen);
  let hasItem = features.has(constants.COMMUNITY);
  const items = [];
  if (canManageGuild) {
    let tmp2Result;
    const TableRow = pushScreen(7022).TableRow;
    const obj = { label: null, arrow: true, icon: null, onPress: null };
    const intl = pushScreen(1114).intl;
    const string = intl.string;
    const t = pushScreen(1114).t;
    if (hasItem) {
      obj.label = string(t.nRtNqn);
      const obj2 = { IconComponent: pushScreen(18235).TreehouseIcon };
      const Icon2 = tmp3(7022).TableRow.Icon;
      obj.icon = closure_15(Icon2, obj2);
      obj.onPress = function onPress() {
        return pushScreen(constants.COMMUNITY, {});
      };
      tmp2Result = tmp2(TableRow, obj, "community-overview");
    } else {
      obj.label = string(t.ElKTeb);
      const obj3 = { IconComponent: pushScreen(18235).TreehouseIcon };
      const Icon = tmp3(7022).TableRow.Icon;
      obj.icon = closure_15(Icon, obj3);
      obj.onPress = function onPress() {
        return pushScreen(constants.COMMUNITY_INTRO, {});
      };
      tmp2Result = tmp2(TableRow, obj, "community-intro");
    }
    items.push(tmp2Result);
  }
  if (hasItem) {
    hasItem = canViewGuildAnalytics;
  }
  if (hasItem) {
    const obj4 = {
      label: intl2.string(pushScreen(1114).t["0wWfUG"]),
      arrow: true,
      icon: closure_15(Icon3, obj5),
      onPress() {
          return pushScreen(constants.ANALYTICS);
        }
    };
    const TableRow2 = pushScreen(7022).TableRow;
    intl2 = pushScreen(1114).intl;
    obj5 = { IconComponent: pushScreen(11658).AnalyticsIcon };
    Icon3 = pushScreen(7022).TableRow.Icon;
    items.push(closure_15(TableRow2, obj4, "analytics"));
  }
  let tmp11 = null;
  if (0 !== items.length) {
    const obj6 = { title: intl3.string(pushScreen(1114).t["1g9A/f"]), hasIcons: true, children: items };
    const TableRowGroup = pushScreen(7113).TableRowGroup;
    intl3 = pushScreen(1114).intl;
    tmp11 = closure_15(TableRowGroup, obj6);
  }
  return tmp11;
}
function GuildSettingsModalLandingInner(guild) {
  let Stack;
  let canManageBans;
  let canManageChannels;
  let canManageGuild;
  let canManageGuildExpressions;
  let canManageRoles;
  let canManageWebhooks;
  let canViewAuditLog;
  let canViewGuildAnalytics;
  let isGuildAdmin;
  let items4;
  let items5;
  let items6;
  let obj9;
  guild = guild.guild;
  const updateErrors = guild.updateErrors;
  const tmp = guild;
  const contentContainerStyle = guild.contentContainerStyle;
  let obj = guild(5916);
  const tmp3 = updateErrors;
  const token = obj.useToken(updateErrors(575).modules.mobile.TABLE_ROW_PADDING);
  const tmp5 = closure_18();
  let obj2 = guild(1509);
  navigation = obj2.useNavigation();
  let obj3 = guild(504);
  let items = [GuildChannelStore];
  const stateFromStores = obj3.useStateFromStores(items, () => {
    let id;
    const getChannels = GuildChannelStore.getChannels;
    if (guild != null) {
      id = guild.id;
    }
    const channels = getChannels(id);
    let tmp4;
    if (channels != null) {
      tmp4 = channels[map1.GUILD_CATEGORY];
    }
    return tmp4;
  });
  let items1 = [PermissionStore];
  const obj4 = guild(504);
  const stateFromStoresObject = obj4.useStateFromStoresObject(items1, () => PermissionStore.getGuildPermissionProps(guild));
  const effect = react.useEffect(() => {
    const LANDING = constants.LANDING;
    const obj2 = { settings_type: "guild", origin_pane: "t", destination_pane: LANDING };
    const obj = updateErrors(dependencyMap[9]);
    obj.trackWithMetadata(constants2.SETTINGS_PANE_VIEWED, obj2);
  }, []);
  const items2 = [navigation];
  const callback = react.useCallback(() => {
    const items = [...arguments];
    const first = items[0];
    const state = navigation.getState();
    let name;
    if (state.routes[state.index] != null) {
      name = tmp5.name;
    }
    if (name !== first) {
      const obj = GuildSettingsActionCreatorsDefault;
      obj.setSection(first);
      const navigate = tmp3.navigate;
      const items1 = [];
      HermesBuiltin.arraySpread(items1, items, 0);
      HermesBuiltin.apply(navigate, items1, navigation);
      const LANDING = constants.LANDING;
      const obj3 = { settings_type: "guild", origin_pane: LANDING, destination_pane: first };
      const obj2 = AppAnalyticsUtilsDefault;
      obj2.trackWithMetadata(constants2.SETTINGS_PANE_VIEWED, obj3);
    }
  }, items2);
  ({ canManageGuild, isGuildAdmin, canManageRoles, canManageBans, canManageGuildExpressions, canManageChannels, canViewAuditLog, canManageWebhooks, canViewGuildAnalytics } = stateFromStoresObject);
  const obj6 = guild(20902);
  const tmp11 = obj6.useChannelsAllowedToUnlink(guild.id).length > 0;
  const obj7 = guild(7917);
  const canManageGuildRoleSubscriptions = obj7.useCanManageGuildRoleSubscriptions(guild);
  let result = canManageGuild;
  const obj5 = react;
  if (result) {
    const tmpResult = tmp(7944);
    result = tmpResult.isGuildOfficialMessagesEnabled(guild, "GuildSettingsModalLanding");
  }
  const items3 = [updateErrors.message];
  const layoutEffect = obj5.useLayoutEffect(() => {
    if (null != updateErrors.message) {
      const obj = ToastUtils;
      obj.presentError(tmp.message);
    }
  }, items3);
  const obj8 = { style: tmp5.container, contentContainerStyle: items4, children: closure_16(Stack, obj9) };
  items4 = [tmp5.containerContent, contentContainerStyle];
  const Form = tmp(8422).Form;
  obj9 = { style: { paddingHorizontal: token }, spacing: tmp3(575).space.PX_24, children: items5 };
  Stack = tmp(5924).Stack;
  items5 = [, , , , , , ];
  const obj10 = {
    iconProps: {
      onUpload: function handleGuildIconUpload(base64) {
        const obj = GuildSettingsActionCreatorsDefault;
        obj.updateIcon(guild.id, base64);
      },
      type: "guild",
      icon: guild.icon,
      name: guild.name,
      makeURL(icon) {
        let guildIconURL = icon;
        if (guildIconURL) {
          const obj2 = { id: guild.id, icon, canAnimate: true, size: 64 };
          const obj = AvatarUtilsDefault;
          guildIconURL = obj.getGuildIconURL(obj2);
        }
        return guildIconURL;
      },
      disabled: !stateFromStoresObject.canManageGuild
    },
    text: guild.name,
    textAccessibilityRole: "header"
  };
  items5[0] = closure_15(tmp3(20197), obj10);
  items5[1] = closure_15(SettingsSection, { guild, categories: stateFromStores, isGuildAdmin, canManageGuild, canManageChannels, canUnlinkChannelLobbies: tmp11, canManageWebhooks, pushScreen: callback });
  const obj11 = { guildId: guild.id, canManageGuildExpressions, canConfigureOfficialMessages: result, pushScreen: callback };
  items5[2] = closure_15(ExpressionSection, obj11);
  items5[3] = closure_15(PeopleSection, { canManageGuild, canManageRoles, pushScreen: callback });
  items5[4] = closure_15(ModerationSection, { canManageGuild, canViewAuditLog, canManageBans, pushScreen: callback });
  items5[5] = closure_15(CommunitySection, { guild, canManageGuild, canViewGuildAnalytics, pushScreen: callback });
  let tmp17Result = canManageGuildRoleSubscriptions;
  const tmp16 = closure_17;
  if (tmp17Result) {
    const obj12 = { guild, pushScreen: callback };
    tmp17Result = tmp17(tmp3(20903), obj12);
  }
  const obj13 = { children: items6 };
  items5[6] = tmp17Result;
  items6 = [tmp17(Form, obj8), tmp17(tmp(7575).NavScrim, {})];
  return closure_16(tmp16, obj13);
}
({ GuildFeatures: unpackModuleId, GuildSettingsSections: closure_12, ChannelTypes: map1, AnalyticEvents: closure_14 } = Constants);
({ jsx: closure_15, jsxs: closure_16, Fragment: closure_17 } = Fragment);
let closure_18 = createStyles.createStyles({ container: { flex: 1 }, containerContent: { paddingTop: 16 } });
let result = size.fileFinishedImporting("modules/guild_settings/native/GuildSettingsModalLanding.tsx");

export default function GuildSettingsModalLanding(guildId) {
  let errors;
  guildId = guildId.guildId;
  const contentContainerStyle = guildId.contentContainerStyle;
  let obj = guildId(504);
  const items = [GuildStore];
  const stateFromStores = obj.useStateFromStores(items, () => GuildStore.getGuild(guildId));
  guildId(504);
  [][0] = GuildSettingsStore;
  let tmp4 = null;
  if (null != stateFromStores) {
    const obj2 = { guild: stateFromStores, contentContainerStyle, updateErrors: tmp3 };
    tmp4 = closure_15(GuildSettingsModalLandingInner, obj2);
  }
  return tmp4;
};
