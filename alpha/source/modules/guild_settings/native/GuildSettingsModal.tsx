// Module ID: 20748
// Function ID: 20749
// Name: GuildSettingsModal
// Dependencies: [32, 19, 5163, 9329, 1071, 21, 18751, 9328, 1267, 1114, 6952, 20749, 20761, 20770, 20771, 20790, 20809, 20814, 20827, 20841, 20856, 20869, 20884, 20886, 20042, 20054, 20894, 20898, 20899, 20930, 20931, 20932, 20056, 18752, 20933, 20934, 20957, 20978, 2708, 20982, 21020, 21023, 21026, 12827, 12840, 12846, 21027, 21035, 21036, 21061, 21083, 21149, 21150, 21164, 21201, 21204, 21205, 21208, 21216, 21217, 1636, 6786, 504, 7436, 2]
// Exports: default

// Module 20748 (GuildSettingsModal)
import Fragment from "Fragment" /* 21 */;
import intl47 from "intl" /* 1114 */;
import discord_common_AnalyticsUtils from "discord_common/AnalyticsUtils" /* 1267 */;
import _modDef2708 from "module_2708" /* 2708 */;
import NavigatorHeader from "NavigatorHeader" /* 6952 */;
import GuildSettingsActionCreatorsDefault from "GuildSettingsActionCreators" /* 9328 */;
import GuildSettingsModalChannelsActionCreatorsDefault from "GuildSettingsModalChannelsActionCreators" /* 18751 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import GuildStore from "GuildStore" /* 5163 */;
import GuildSettingsStore from "GuildSettingsStore" /* 9329 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let importDefault;

let metroImportAll;
let metroImportDefault;
function close() {
  const obj = GuildSettingsModalChannelsActionCreatorsDefault;
  obj.terminate();
  const obj2 = GuildSettingsActionCreatorsDefault;
  obj2.close();
}
({ GuildSettingsSections: metroImportDefault, WebhookTypes: metroImportAll } = Constants);
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/guild_settings/native/GuildSettingsModal.tsx");

export default function GuildSettingsModal() {
  let LANDING;
  let closure_1;
  let stateFromStores;
  let tmp13;
  let tmp = stateFromStores;
  const bottom = require("useSafeAreaInsets")().bottom;
  let tmp2 = require("react")(() => GuildSettingsStore.getGuildId());
  importDefault = tmp2;
  let obj = bottom(stateFromStores[62]);
  const items = [GuildStore];
  stateFromStores = obj.useStateFromStores(items, () => GuildStore.getGuild(closure_1));
  const items1 = [bottom, tmp2];
  const memo = react.useMemo(() => {
    let closeGuildSettings;
    let intl;
    let intl10;
    let intl11;
    let intl12;
    let intl13;
    let intl14;
    let intl15;
    let intl16;
    let intl17;
    let intl18;
    let intl19;
    let intl2;
    let intl20;
    let intl21;
    let intl22;
    let intl23;
    let intl24;
    let intl25;
    let intl26;
    let intl27;
    let intl28;
    let intl29;
    let intl3;
    let intl30;
    let intl31;
    let intl32;
    let intl33;
    let intl34;
    let intl35;
    let intl36;
    let intl37;
    let intl38;
    let intl39;
    let intl4;
    let intl40;
    let intl41;
    let intl42;
    let intl43;
    let intl44;
    let intl45;
    let intl46;
    let intl5;
    let intl6;
    let intl7;
    let intl8;
    let intl9;
    let obj2;
    let obj5;
    let tmp;
    let tmp2;
    if (null != closure_1) {
      let closure_0 = tmp;
      let obj = { contentContainerStyle: obj2 };
      const obj3 = {};
      obj2 = { paddingBottom: 16 + bottom };
      const LANDING = metroImportDefault.LANDING;
      const obj4 = {
        impressionName: discord_common_AnalyticsUtils.ImpressionNames.GUILD_SETTINGS_LANDING,
        title: intl.string(intl47.t["154/bL"]),
        headerLeft: obj5.getHeaderCloseButton(close),
        render() {
            obj = { guildId };
            const tmp = closure_2_1(stateFromStores[11]);
            const merged = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      intl = intl47.intl;
      obj3[LANDING] = obj4;
      obj5 = NavigatorHeader;
      const OVERVIEW = metroImportDefault.OVERVIEW;
      const obj6 = {
        impressionName: discord_common_AnalyticsUtils.ImpressionNames.GUILD_SETTINGS_OVERVIEW,
        title: intl2.string(intl47.t["/dp6yY"]),
        render() {
            obj = {};
            const tmp = closure_2_1(stateFromStores[12]);
            const merged = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      intl2 = intl47.intl;
      obj3[OVERVIEW] = obj6;
      const MODERATION = metroImportDefault.MODERATION;
      const obj7 = {
        impressionName: discord_common_AnalyticsUtils.ImpressionNames.GUILD_SETTINGS_MODERATION,
        title: intl3.string(intl47.t["5tbTdV"]),
        render() {
            obj = {};
            const tmp = closure_2_1(stateFromStores[13]);
            const merged = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      intl3 = intl47.intl;
      obj3[MODERATION] = obj7;
      const GUILD_AUTOMOD = metroImportDefault.GUILD_AUTOMOD;
      const obj8 = {
        title: intl4.string(intl47.t.uRelgx),
        postponeRender: true,
        render() {
            obj = { guildId };
            const tmp = closure_2_1(stateFromStores[14]);
            const merged = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      intl4 = intl47.intl;
      obj3[GUILD_AUTOMOD] = obj8;
      const GUILD_AUTOMOD_RULE = metroImportDefault.GUILD_AUTOMOD_RULE;
      const obj9 = {
        title: intl5.string(intl47.t.uRelgx),
        render(arg0) {
            obj = { guildId };
            const tmp = closure_2_1(stateFromStores[15]);
            const merged = Object.assign(arg0);
            const merged1 = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      intl5 = intl47.intl;
      obj3[GUILD_AUTOMOD_RULE] = obj9;
      const AUDIT_LOG = metroImportDefault.AUDIT_LOG;
      const obj10 = {
        impressionName: discord_common_AnalyticsUtils.ImpressionNames.GUILD_SETTINGS_AUDIT_LOG,
        title: intl6.string(intl47.t.SPWLyT),
        postponeRender: true,
        render() {
            obj = { guildId };
            const tmp = closure_2_1(stateFromStores[16]);
            const merged = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      intl6 = intl47.intl;
      obj3[AUDIT_LOG] = obj10;
      const AUDIT_LOG_FILTER = metroImportDefault.AUDIT_LOG_FILTER;
      const obj11 = {
        title: intl7.string(intl47.t.pEasFX),
        render(arg0) {
            obj = { guildId };
            const tmp = closure_2_1(stateFromStores[17]);
            const merged = Object.assign(arg0);
            const merged1 = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      intl7 = intl47.intl;
      obj3[AUDIT_LOG_FILTER] = obj11;
      const INTEGRATIONS = metroImportDefault.INTEGRATIONS;
      const obj12 = {
        impressionName: discord_common_AnalyticsUtils.ImpressionNames.GUILD_SETTINGS_INTEGRATION,
        title: intl8.string(intl47.t.CIsNZw),
        render() {
            obj = {};
            const tmp = closure_2_1(stateFromStores[18]);
            const merged = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      intl8 = intl47.intl;
      obj3[INTEGRATIONS] = obj12;
      const EMOJI = metroImportDefault.EMOJI;
      const obj13 = {
        impressionName: discord_common_AnalyticsUtils.ImpressionNames.GUILD_SETTINGS_EMOJI,
        title: intl9.string(intl47.t.sMOuuS),
        postponeRender: true,
        render() {
            obj = { guildId };
            const tmp = closure_2_1(stateFromStores[19]);
            const merged = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      intl9 = intl47.intl;
      obj3[EMOJI] = obj13;
      const STICKERS = metroImportDefault.STICKERS;
      const obj14 = {
        impressionName: discord_common_AnalyticsUtils.ImpressionNames.GUILD_SETTINGS_STICKERS,
        title: intl10.string(intl47.t.R5nQkS),
        postponeRender: true,
        render() {
            obj = { guildId };
            const tmp = closure_2_1(stateFromStores[20]);
            const merged = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      intl10 = intl47.intl;
      obj3[STICKERS] = obj14;
      const SOUNDBOARD = metroImportDefault.SOUNDBOARD;
      const obj15 = {
        impressionName: discord_common_AnalyticsUtils.ImpressionNames.GUILD_SETTINGS_SOUNDBOARD,
        title: intl11.string(intl47.t.OWQNYr),
        postponeRender: true,
        render() {
            obj = { guildId };
            const tmp = closure_2_1(stateFromStores[21]);
            const merged = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      intl11 = intl47.intl;
      obj3[SOUNDBOARD] = obj15;
      const TAG = metroImportDefault.TAG;
      const obj16 = {
        impressionName: discord_common_AnalyticsUtils.ImpressionNames.GUILD_SETTINGS_TAG,
        title: intl12.string(intl47.t["2QmKZ2"]),
        render() {
            obj = { guildId };
            const tmp = closure_2_1(stateFromStores[22]);
            const merged = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      intl12 = intl47.intl;
      obj3[TAG] = obj16;
      const TAG_CUSTOMIZE = metroImportDefault.TAG_CUSTOMIZE;
      const obj17 = {
        title: intl13.string(intl47.t.r4R7mm),
        render() {
            obj = { guildId };
            const tmp = closure_2_1(stateFromStores[23]);
            const merged = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      intl13 = intl47.intl;
      obj3[TAG_CUSTOMIZE] = obj17;
      const WEBHOOKS = metroImportDefault.WEBHOOKS;
      const obj18 = {
        impressionName: discord_common_AnalyticsUtils.ImpressionNames.GUILD_SETTINGS_WEBHOOKS,
        title: intl14.string(intl47.t.jp25Id),
        render() {
            obj = { guildId, webhookType: constants.INCOMING };
            const tmp = closure_2_1(stateFromStores[24]);
            const merged = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      intl14 = intl47.intl;
      obj3[WEBHOOKS] = obj18;
      const EDIT_WEBHOOK = metroImportDefault.EDIT_WEBHOOK;
      const obj19 = {
        title: intl15.string(intl47.t["6SE3L3"]),
        render(arg0) {
            obj = {};
            const tmp = closure_2_1(stateFromStores[25]);
            const merged = Object.assign(arg0);
            const merged1 = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      intl15 = intl47.intl;
      obj3[EDIT_WEBHOOK] = obj19;
      const CHANNELS_FOLLOWED = metroImportDefault.CHANNELS_FOLLOWED;
      const obj20 = {
        impressionName: discord_common_AnalyticsUtils.ImpressionNames.GUILD_SETTINGS_WEBHOOKS,
        title: intl16.string(intl47.t.OrV60r),
        render() {
            obj = { guildId, webhookType: constants.CHANNEL_FOLLOWER };
            const tmp = closure_2_1(stateFromStores[24]);
            const merged = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      intl16 = intl47.intl;
      obj3[CHANNELS_FOLLOWED] = obj20;
      const INTEGRATION_SETTINGS = metroImportDefault.INTEGRATION_SETTINGS;
      const obj21 = {
        impressionName: discord_common_AnalyticsUtils.ImpressionNames.GUILD_SETTINGS_INTEGRATION,
        title: intl17.string(intl47.t.sE5hSZ),
        render(arg0) {
            obj = {};
            const tmp = closure_2_1(stateFromStores[26]);
            const merged = Object.assign(arg0);
            const merged1 = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      intl17 = intl47.intl;
      obj3[INTEGRATION_SETTINGS] = obj21;
      const INTEGRATION_PLATFORM = metroImportDefault.INTEGRATION_PLATFORM;
      const obj22 = {
        title: intl18.string(intl47.t.CIsNZw),
        render(arg0) {
            obj = { closeGuildSettings };
            const tmp = closure_2_1(stateFromStores[27]);
            const merged = Object.assign(arg0);
            const merged1 = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      intl18 = intl47.intl;
      obj3[INTEGRATION_PLATFORM] = obj22;
      const INTEGRATION_APPLICATION = metroImportDefault.INTEGRATION_APPLICATION;
      const obj23 = {
        title: intl19.string(intl47.t.CIsNZw),
        render(arg0) {
            obj = {};
            const tmp = closure_2_1(stateFromStores[28]);
            const merged = Object.assign(arg0);
            const merged1 = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      intl19 = intl47.intl;
      obj3[INTEGRATION_APPLICATION] = obj23;
      const INTEGRATION_BOT_PERMISSIONS = metroImportDefault.INTEGRATION_BOT_PERMISSIONS;
      const obj24 = {
        title: intl20.string(intl47.t.xrmhRX),
        render(arg0) {
            obj = {};
            const tmp = closure_2_1(stateFromStores[29]);
            const merged = Object.assign(arg0);
            const merged1 = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      intl20 = intl47.intl;
      obj3[INTEGRATION_BOT_PERMISSIONS] = obj24;
      const INTEGRATION_COMMAND_PERMISSIONS = metroImportDefault.INTEGRATION_COMMAND_PERMISSIONS;
      const obj25 = {
        title: intl21.string(intl47.t["N+InBa"]),
        render(arg0) {
            obj = {};
            const tmp = closure_2_1(stateFromStores[30]);
            const merged = Object.assign(arg0);
            const merged1 = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      intl21 = intl47.intl;
      obj3[INTEGRATION_COMMAND_PERMISSIONS] = obj25;
      const LOBBIES_LINKED = metroImportDefault.LOBBIES_LINKED;
      const obj26 = {
        title: intl22.string(intl47.t.tqtDXC),
        render() {
            obj = { guildId };
            const tmp = closure_2_1(stateFromStores[31]);
            const merged = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      intl22 = intl47.intl;
      obj3[LOBBIES_LINKED] = obj26;
      const EDIT_LINKED_LOBBY = metroImportDefault.EDIT_LINKED_LOBBY;
      const obj27 = {
        title: intl23.string(intl47.t.OJknhi),
        render(arg0) {
            obj = {};
            const tmp = closure_2_1(stateFromStores[32]);
            const merged = Object.assign(arg0);
            const merged1 = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      intl23 = intl47.intl;
      obj3[EDIT_LINKED_LOBBY] = obj27;
      const CHANNELS = metroImportDefault.CHANNELS;
      const obj28 = {
        impressionName: discord_common_AnalyticsUtils.ImpressionNames.GUILD_SETTINGS_CHANNELS,
        title: intl24.string(intl47.t.OGiMXJ),
        postponeRender: true,
        render() {
            obj = { guildId, onDone: closure_2_1(stateFromStores[6]).stopReordering };
            const tmp = closure_2_1(stateFromStores[33]);
            const merged = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      intl24 = intl47.intl;
      obj3[CHANNELS] = obj28;
      const SECURITY = metroImportDefault.SECURITY;
      const obj29 = {
        impressionName: discord_common_AnalyticsUtils.ImpressionNames.GUILD_SETTINGS_SECURITY,
        title: intl25.string(intl47.t.Am9YHi),
        render() {
            obj = { guildId };
            const tmp = closure_2_1(stateFromStores[34]);
            const merged = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      intl25 = intl47.intl;
      obj3[SECURITY] = obj29;
      const ROLES = metroImportDefault.ROLES;
      const obj30 = {
        impressionName: discord_common_AnalyticsUtils.ImpressionNames.GUILD_SETTINGS_ROLES,
        title: intl26.string(intl47.t["LPJmL/"]),
        render() {
            obj = { guildId };
            const tmp = closure_2_1(stateFromStores[35]);
            const merged = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      intl26 = intl47.intl;
      obj3[ROLES] = obj30;
      const ROLE_EDIT_REFRESH = metroImportDefault.ROLE_EDIT_REFRESH;
      const obj31 = {
        title: intl27.string(intl47.t["LPJmL/"]),
        render(arg0) {
            obj = { guildId };
            const tmp = closure_2_1(stateFromStores[36]);
            const merged = Object.assign(arg0);
            const merged1 = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      intl27 = intl47.intl;
      obj3[ROLE_EDIT_REFRESH] = obj31;
      const VANITY_URL = metroImportDefault.VANITY_URL;
      const obj32 = {
        title: intl28.string(intl47.t["5XZKy/"]),
        render() {
            obj = { guildId };
            const tmp = closure_2_1(stateFromStores[37]);
            const merged = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      intl28 = intl47.intl;
      obj3[VANITY_URL] = obj32;
      const LINKED_GAME_ORGANIZATION = metroImportDefault.LINKED_GAME_ORGANIZATION;
      const obj33 = {
        impressionName: discord_common_AnalyticsUtils.ImpressionNames.GUILD_SETTINGS_LINKED_GAME_ORGANIZATION,
        title: intl29.string(_modDef2708["81y3Y1"]),
        render() {
            obj = {};
            const tmp = closure_2_1(stateFromStores[39]);
            const merged = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      intl29 = intl47.intl;
      obj3[LINKED_GAME_ORGANIZATION] = obj33;
      const INSTANT_INVITES = metroImportDefault.INSTANT_INVITES;
      const obj34 = {
        impressionName: discord_common_AnalyticsUtils.ImpressionNames.GUILD_SETTINGS_INVITES,
        title: intl30.string(intl47.t.ngRFjZ),
        postponeRender: true,
        render() {
            obj = { guildId };
            const tmp = closure_2_1(stateFromStores[40]);
            const merged = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      intl30 = intl47.intl;
      obj3[INSTANT_INVITES] = obj34;
      const GUILD_TEMPLATES = metroImportDefault.GUILD_TEMPLATES;
      const obj35 = {
        impressionName: discord_common_AnalyticsUtils.ImpressionNames.GUILD_SETTINGS_TEMPLATE,
        title: intl31.string(intl47.t.KUw7Ss),
        postponeRender: true,
        render() {
            obj = { guildId };
            const tmp = closure_2_1(stateFromStores[41]);
            const merged = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      intl31 = intl47.intl;
      obj3[GUILD_TEMPLATES] = obj35;
      const MEMBERS = metroImportDefault.MEMBERS;
      const obj36 = {
        impressionName: discord_common_AnalyticsUtils.ImpressionNames.GUILD_SETTINGS_MEMBERS,
        title: intl32.string(intl47.t["9Oq93m"]),
        postponeRender: true,
        render() {
            obj = { guildId };
            const tmp = closure_2_1(stateFromStores[42]);
            const merged = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      intl32 = intl47.intl;
      obj3[MEMBERS] = obj36;
      const obj37 = {
        render(arg0) {
            obj = { guildId };
            const GuildSettingsModalMemberEditScene = bottom(stateFromStores[43]).GuildSettingsModalMemberEditScene;
            const merged = Object.assign(arg0);
            const merged1 = Object.assign(obj);
            return closure_2_9(GuildSettingsModalMemberEditScene, obj);
          }
      };
      obj3[metroImportDefault.MEMBER_EDIT] = obj37;
      const obj38 = {
        headerTitle() {
            return null;
          },
        render(arg0) {
            obj = { guildId };
            const tmp = closure_2_1(stateFromStores[44]);
            const merged = Object.assign(arg0);
            const merged1 = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      obj3[metroImportDefault.MEMBER_KICK] = obj38;
      const obj39 = {
        headerTitle() {
            return null;
          },
        render(arg0) {
            obj = { guildId };
            const tmp = closure_2_1(stateFromStores[45]);
            const merged = Object.assign(arg0);
            const merged1 = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      obj3[metroImportDefault.MEMBER_BAN] = obj39;
      const BANS = metroImportDefault.BANS;
      const obj40 = {
        impressionName: discord_common_AnalyticsUtils.ImpressionNames.GUILD_SETTINGS_BANS,
        title: intl33.string(intl47.t.ZbeITS),
        postponeRender: true,
        render() {
            obj = { guildId };
            const tmp = closure_2_1(stateFromStores[46]);
            const merged = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      intl33 = intl47.intl;
      obj3[BANS] = obj40;
      const COMMUNITY = metroImportDefault.COMMUNITY;
      const obj41 = {
        impressionName: discord_common_AnalyticsUtils.ImpressionNames.GUILD_SETTINGS_COMMUNITY_OVERVIEW,
        title: intl34.string(intl47.t.nRtNqn),
        postponeRender: true,
        render(arg0) {
            obj = { guildId };
            const tmp = closure_2_1(stateFromStores[47]);
            const merged = Object.assign(arg0);
            return closure_2_9(tmp, obj);
          }
      };
      intl34 = intl47.intl;
      obj3[COMMUNITY] = obj41;
      const COMMUNITY_INTRO = metroImportDefault.COMMUNITY_INTRO;
      const obj42 = {
        impressionName: discord_common_AnalyticsUtils.ImpressionNames.GUILD_SETTINGS_COMMUNITY_WELCOME,
        title: intl35.string(intl47.t.ElKTeb),
        render(arg0) {
            obj = { guildId };
            const tmp = closure_2_1(stateFromStores[48]);
            const merged = Object.assign(arg0);
            const merged1 = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      intl35 = intl47.intl;
      obj3[COMMUNITY_INTRO] = obj42;
      const ANALYTICS = metroImportDefault.ANALYTICS;
      const obj43 = {
        impressionName: discord_common_AnalyticsUtils.ImpressionNames.GUILD_SETTINGS_ANALYTICS,
        title: intl36.string(intl47.t["0wWfUG"]),
        postponeRender: true,
        render() {
            obj = { guildId };
            const tmp = closure_2_1(stateFromStores[49]);
            const merged = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      intl36 = intl47.intl;
      obj3[ANALYTICS] = obj43;
      const ROLE_SUBSCRIPTIONS = metroImportDefault.ROLE_SUBSCRIPTIONS;
      const obj44 = {
        title: intl37.string(intl47.t["KzCF/6"]),
        render() {
            obj = { guildId };
            return closure_2_9(closure_2_1(stateFromStores[50]), obj);
          }
      };
      intl37 = intl47.intl;
      obj3[ROLE_SUBSCRIPTIONS] = obj44;
      const ROLE_SUBSCRIPTIONS_ENABLE_MONETIZATION = metroImportDefault.ROLE_SUBSCRIPTIONS_ENABLE_MONETIZATION;
      const obj45 = {
        title: intl38.string(intl47.t["KzCF/6"]),
        render() {
            obj = { guildId };
            return closure_2_9(closure_2_1(stateFromStores[51]), obj);
          }
      };
      intl38 = intl47.intl;
      obj3[ROLE_SUBSCRIPTIONS_ENABLE_MONETIZATION] = obj45;
      const ROLE_SUBSCRIPTIONS_BASIC = metroImportDefault.ROLE_SUBSCRIPTIONS_BASIC;
      const obj46 = {
        title: intl39.string(intl47.t["/CfKoD"]),
        render() {
            obj = { guildId };
            return closure_2_9(closure_2_1(stateFromStores[52]), obj);
          }
      };
      intl39 = intl47.intl;
      obj3[ROLE_SUBSCRIPTIONS_BASIC] = obj46;
      const ROLE_SUBSCRIPTIONS_TIERS = metroImportDefault.ROLE_SUBSCRIPTIONS_TIERS;
      const obj47 = {
        title: intl40.string(intl47.t.pXbGYc),
        render() {
            obj = { guildId };
            return closure_2_9(closure_2_1(stateFromStores[53]), obj);
          }
      };
      intl40 = intl47.intl;
      obj3[ROLE_SUBSCRIPTIONS_TIERS] = obj47;
      const ROLE_SUBSCRIPTIONS_TIER_EDIT = metroImportDefault.ROLE_SUBSCRIPTIONS_TIER_EDIT;
      const obj48 = {
        title: intl41.string(intl47.t["KzCF/6"]),
        render(arg0) {
            obj = { guildId };
            const tmp = closure_2_1(stateFromStores[54]);
            const merged = Object.assign(arg0);
            return closure_2_9(tmp, obj);
          }
      };
      intl41 = intl47.intl;
      obj3[ROLE_SUBSCRIPTIONS_TIER_EDIT] = obj48;
      const ROLE_SUBSCRIPTIONS_PAYMENTS = metroImportDefault.ROLE_SUBSCRIPTIONS_PAYMENTS;
      const obj49 = {
        title: intl42.string(intl47.t.p2Rsdl),
        render() {
            obj = { guildId };
            return closure_2_9(closure_2_1(stateFromStores[55]), obj);
          }
      };
      intl42 = intl47.intl;
      obj3[ROLE_SUBSCRIPTIONS_PAYMENTS] = obj49;
      const ROLE_SUBSCRIPTIONS_EMOJIS = metroImportDefault.ROLE_SUBSCRIPTIONS_EMOJIS;
      const obj50 = {
        title: intl43.string(intl47.t.C5Dbwn),
        render() {
            obj = { guildId };
            return closure_2_9(closure_2_1(stateFromStores[56]), obj);
          }
      };
      intl43 = intl47.intl;
      obj3[ROLE_SUBSCRIPTIONS_EMOJIS] = obj50;
      const ROLE_SUBSCRIPTIONS_TIER_TEMPLATE_SELECTION = metroImportDefault.ROLE_SUBSCRIPTIONS_TIER_TEMPLATE_SELECTION;
      const obj51 = {
        title: intl44.string(intl47.t["KzCF/6"]),
        render(arg0) {
            obj = { guildId };
            const tmp = closure_2_1(stateFromStores[57]);
            const merged = Object.assign(arg0);
            return closure_2_9(tmp, obj);
          }
      };
      intl44 = intl47.intl;
      obj3[ROLE_SUBSCRIPTIONS_TIER_TEMPLATE_SELECTION] = obj51;
      const OFFICIAL_MESSAGES = metroImportDefault.OFFICIAL_MESSAGES;
      const obj52 = {
        title: intl45.string(intl47.t.xHEzFh),
        render() {
            obj = { guildId };
            return closure_2_9(closure_2_1(stateFromStores[58]), obj);
          }
      };
      intl45 = intl47.intl;
      obj3[OFFICIAL_MESSAGES] = obj52;
      const GUILD_SPACE = metroImportDefault.GUILD_SPACE;
      const obj53 = {
        title: intl46.string(intl47.t.OBskVU),
        render() {
            obj = {};
            const tmp = closure_2_1(stateFromStores[59]);
            const merged = Object.assign(obj);
            return closure_2_9(tmp, obj);
          }
      };
      intl46 = intl47.intl;
      obj3[GUILD_SPACE] = obj53;
      tmp2 = obj3;
    }
    return tmp2;
  }, items1);
  const items2 = [stateFromStores, tmp2];
  const effect = react.useEffect(() => {
    const tmp = null != closure_1 && null != stateFromStores;
    if (!tmp) {
      const obj = GuildSettingsActionCreatorsDefault;
      obj.close();
    }
  }, items2);
  const first = _slicedToArray(react.useState(() => GuildSettingsStore.getSavedRouteState()), 1)[0];
  let tmp10Result = null;
  const tmp3 = bottom;
  if (null != memo) {
    let obj2 = { onWillFocus: tmp8, initialRouteName: LANDING, initialRouteState: tmp13, screens: memo };
    LANDING = undefined;
    const Navigator = tmp3(tmp[63]).Navigator;
    const tmp10 = jsx;
    if (null == first) {
      LANDING = constants.LANDING;
    }
    tmp13 = undefined;
    if (null != first) {
      tmp13 = first;
    }
    tmp10Result = tmp10(Navigator, obj2);
  }
  return tmp10Result;
};
