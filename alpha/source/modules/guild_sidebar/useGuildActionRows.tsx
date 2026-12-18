// Module ID: 18817
// Function ID: 18818
// Name: useGuildActionRows
// Dependencies: [32, 7863, 9908, 1071, 13549, 7861, 7834, 7856, 7846, 7862, 563, 18818, 7865, 13497, 7867, 10767, 12126, 9203, 13711, 18771, 7871, 7870, 18819, 9825, 5163, 2]
// Exports: default

// Module 18817 (useGuildActionRows)
import Constants from "Constants" /* 1071 */;
import useIsNewMemberDefault from "useIsNewMember" /* 7865 */;
import GuildSidebarConstants from "GuildSidebarConstants" /* 9908 */;
import useGuildOnboardingAvailableDefault from "useGuildOnboardingAvailable" /* 12126 */;
import useCanSeeEventsInChannelListDefault from "useCanSeeEventsInChannelList" /* 13549 */;
import useHasAllocateBoostPermissionDefault from "useHasAllocateBoostPermission" /* 13711 */;
import useTotalPossibleBoostCountDefault from "useTotalPossibleBoostCount" /* 18771 */;
import useShowConjureChannelDefault from "useShowConjureChannel" /* 18818 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import GuildOnboardingHomeSettingsStore from "GuildOnboardingHomeSettingsStore" /* 7863 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const ChannelListGuildActionRow = GuildSidebarConstants.ChannelListGuildActionRow;
const GuildFeatures = Constants.GuildFeatures;
let result = size.fileFinishedImporting("modules/guild_sidebar/useGuildActionRows.tsx");

export default function useGuildActionRows(id) {
  let features2;
  let features3;
  _require = id;
  const tmp2 = useCanSeeEventsInChannelListDefault(id.id);
  const obj = require("canReviewGuildMemberApplications");
  let canReviewGuildMemberApplications = obj.useCanReviewGuildMemberApplications(id.id);
  const obj2 = require("useRoleSubscriptionsVisibleInGuild");
  const showRoleSubscriptionsInChannelList = obj2.useShowRoleSubscriptionsInChannelList(id.id);
  const obj3 = require("useGuildShopVisibleInGuild");
  const guildShopVisibleInGuild = obj3.useGuildShopVisibleInGuild(id);
  const obj4 = require("SlayerStorefrontUtils");
  const result = obj4.hasSocialLayerStorefront(id);
  const obj5 = require("OnboardingHomeUtils");
  const canSeeOnboardingHome = obj5.useCanSeeOnboardingHome(id.id);
  const items = [GuildOnboardingHomeSettingsStore];
  const items1 = [id.id];
  const obj6 = require("useStateFromStores");
  const stateFromStores = obj6.useStateFromStores(items, () => GuildOnboardingHomeSettingsStore.getNewMemberActions(id.id), items1);
  const tmp9 = useShowConjureChannelDefault(id);
  const tmp10 = useIsNewMemberDefault(id.id);
  const obj7 = require("MemberActionUtils");
  const allActionsCompleted = obj7.useAllActionsCompleted(id.id);
  const obj8 = require("MemberSafetyPermissionsUtils");
  const canAccessMemberSafetyPage = obj8.useCanAccessMemberSafetyPage(id.id);
  const obj9 = require("canUseGuildSpace");
  const canUseGuildSpace = obj9.useCanUseGuildSpace(id.id, "useGuildActionRows");
  const tmp14 = useGuildOnboardingAvailableDefault(id);
  const features = id.features;
  const obj10 = require("isOptInEnabled");
  const optInEnabledForGuild = obj10.useOptInEnabledForGuild(id.id);
  const hasItem = features.has(GuildFeatures.HUB);
  ({ features: features2, features: features3 } = id);
  const hasItem1 = features2.has(GuildFeatures.COMMUNITY);
  const hasItem2 = features3.has(GuildFeatures.ENABLED_MODERATION_EXPERIENCE_FOR_NON_COMMUNITY);
  const tmp20 = useHasAllocateBoostPermissionDefault(id.id);
  const tmp21 = useTotalPossibleBoostCountDefault(id);
  const obj11 = require("GuildOfficialMessageUtils");
  const isGuildOfficialMessagesEnabled = obj11.useIsGuildOfficialMessagesEnabled(id.id, "useGuildActionRows");
  const obj12 = require("GameServerExperiment");
  const gameServerEnabled = obj12.useGameServerEnabled(id.id, "useGuildActionRows");
  const features4 = id.features;
  const hasItem3 = features4.has(GuildFeatures.GAME_SERVERS);
  const obj13 = require("GameServerTabAlwaysOnExperiment");
  const isGameServerTabAlwaysOnEnabled = obj13.useIsGameServerTabAlwaysOnEnabled("useGuildActionRows");
  require("useSelectedDismissibleContent");
  const tmp16 = GuildFeatures;
  const tmp3 = _require;
  if (gameServerEnabled) {
    if (isGameServerTabAlwaysOnEnabled) {
      let items2;
      if (!hasItem3) {
        items2 = [tmp3(5163).DismissibleContent.EMPTY_GAME_SERVER_TAB];
      }
      const items3 = [];
      const first = _slicedToArray(tmp27(items2, { bypassAutoDismiss: true }), 1)[0];
      if (hasItem) {
        items3.push(ChannelListGuildActionRow.GUILD_HUB_HEADER_OPTIONS);
      }
      if (!allActionsCompleted) {
        if (canSeeOnboardingHome) {
          if (tmp10) {
            if (null != stateFromStores) {
              if (stateFromStores.length > 0) {
                items3.push(ChannelListGuildActionRow.GUILD_NEW_MEMBER_ACTIONS_PROGRESS_BAR);
              }
              const tmp37 = !hasItem && canSeeOnboardingHome;
              if (tmp37) {
                items3.push(ChannelListGuildActionRow.GUILD_HOME);
              }
              if (canUseGuildSpace) {
                items3.push(ChannelListGuildActionRow.GUILD_SPACE);
              }
              if (tmp2) {
                items3.push(ChannelListGuildActionRow.GUILD_SCHEDULED_EVENTS);
              }
              let tmp44 = !hasItem && hasItem1;
              if (tmp44) {
                tmp44 = true === tmp14 || optInEnabledForGuild;
              }
              if (tmp44) {
                items3.push(ChannelListGuildActionRow.CHANNELS_AND_ROLES);
              }
              if (showRoleSubscriptionsInChannelList) {
                items3.push(ChannelListGuildActionRow.GUILD_ROLE_SUBSCRIPTIONS);
              }
              if (guildShopVisibleInGuild) {
                items3.push(ChannelListGuildActionRow.GUILD_SHOP);
              }
              if (result) {
                items3.push(ChannelListGuildActionRow.GUILD_GAME_SHOP);
              }
              if (canReviewGuildMemberApplications) {
                const features5 = id.features;
                canReviewGuildMemberApplications = features5.has(tmp16.MEMBER_VERIFICATION_MANUAL_APPROVAL);
              }
              if (canReviewGuildMemberApplications) {
                items3.push(ChannelListGuildActionRow.GUILD_MOD_DASH_MEMBER_SAFETY);
              }
              if (tmp20) {
                items3.push(ChannelListGuildActionRow.GUILD_BOOSTS);
              }
              if (isGuildOfficialMessagesEnabled) {
                items3.push(ChannelListGuildActionRow.GUILD_OFFICIAL_MESSAGES);
              }
              if (gameServerEnabled) {
                if (hasItem3) {
                  items3.push(ChannelListGuildActionRow.GAME_SERVERS);
                } else if (null != first) {
                  items3.push(ChannelListGuildActionRow.GAME_SERVERS_EMPTY);
                }
              }
              if (tmp9) {
                items3.push(ChannelListGuildActionRow.GUILD_CONJURE);
              }
              return items3;
            }
          }
        }
      }
      const premiumProgressBarEnabled = id.premiumProgressBarEnabled && tmp21 > 0;
      if (premiumProgressBarEnabled) {
        items3.push(ChannelListGuildActionRow.GUILD_PREMIUM_PROGRESS_BAR);
      }
    }
  }
  items2 = [];
};
