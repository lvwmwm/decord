// Module ID: 5550
// Function ID: 5551
// Name: getGuildTransitionRoute
// Dependencies: [5551, 5573, 5250, 5329, 5262, 5302, 5574, 1071, 5256, 5270, 7935, 10858, 7919, 7905, 2]
// Exports: getGuildTransitionRoute

// Module 5550 (getGuildTransitionRoute)
import ChannelConstants from "ChannelConstants" /* 5256 */;
import PseudoGuildLookup from "PseudoGuildLookup" /* 5270 */;
import ConjureUtils from "ConjureUtils" /* 7905 */;
import SlayerStorefrontUtils from "SlayerStorefrontUtils" /* 7919 */;
import OnboardingHomeUtils from "OnboardingHomeUtils" /* 7935 */;
import canUseGuildSpace from "canUseGuildSpace" /* 10858 */;
import ConjureServerProjectRouteStore from "ConjureServerProjectRouteStore" /* 5551 */;
import GuildOnboardingStore from "GuildOnboardingStore" /* 5573 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import GuildChannelStore from "GuildChannelStore" /* 5329 */;
import GuildStore from "GuildStore" /* 5262 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5302 */;
import PrivateChannelSortStore from "PrivateChannelSortStore" /* 5574 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let navigation;

let c10;
let c9;
({ ME: c9, WATERWHEELS: c10 } = Constants);
const StaticChannelRoute = ChannelConstants.StaticChannelRoute;
const CONJURE_PROJECT = StaticChannelRoute.CONJURE_PROJECT;
const result = size.fileFinishedImporting("modules/routing/getGuildTransitionRoute.tsx");

export function getGuildTransitionRoute(id) {
  const obj = PseudoGuildLookup;
  const pseudoGuild = obj.getPseudoGuild(id);
  let entryRoute;
  if (pseudoGuild != null) {
    navigation = pseudoGuild.navigation;
    entryRoute = navigation.getEntryRoute();
  }
  if (null != entryRoute) {
    return entryRoute;
  } else if (id === authStore) {
    return [null, null];
  } else {
    const channelId = SelectedChannelStore.getChannelId(id);
    const defaultChannel = GuildChannelStore.getDefaultChannel(id);
    id = undefined;
    if (defaultChannel != null) {
      id = defaultChannel.id;
    }
    if (id == null) {
      let tmp7;
      if (id === React4) {
        const privateChannelIds = PrivateChannelSortStore.getPrivateChannelIds();
        let first;
        if (privateChannelIds.length > 0) {
          first = privateChannelIds[0];
        }
        tmp7 = first;
      }
      id = tmp7;
    }
    if (channelId === StaticChannelRoute.GUILD_ONBOARDING) {
      if (!GuildOnboardingStore.shouldShowOnboarding(id)) {
        const items = [id, null];
        return items;
      }
    }
    if (channelId === StaticChannelRoute.GUILD_HOME) {
      const tmpResult = OnboardingHomeUtils;
      if (!tmpResult.canSeeOnboardingHome(id)) {
        const items1 = [id, null];
        return items1;
      }
    }
    if (channelId === StaticChannelRoute.GUILD_SPACE) {
      let tmp21;
      const items2 = [, ];
      const tmpResult6 = canUseGuildSpace;
      if (tmpResult6.canUseGuildSpace(GuildStore.getGuild(id), "getChannelIdForGuildTransition")) {
        items2[0] = channelId;
        items2[1] = null;
        tmp21 = items2;
      } else {
        items2[0] = id;
        items2[1] = null;
        tmp21 = items2;
      }
      return tmp21;
    } else {
      if (channelId === StaticChannelRoute.GAME_SHOP) {
        const tmpResult7 = SlayerStorefrontUtils;
        if (tmpResult7.canSeeGameShop(id)) {
          const items3 = [channelId, null];
          return items3;
        }
      }
      if (channelId !== StaticChannelRoute.CONJURE) {
        if (channelId !== StaticChannelRoute.CONJURE_PROJECT) {
          const channel = ChannelStore.getChannel(channelId);
          if (null != channel) {
            let items4;
            if (!channel.isGuildVocal()) {
              const tmpResult8 = PseudoGuildLookup;
              if (tmpResult8.isPseudoGuildViewId(id)) {
                const tmpResult9 = PseudoGuildLookup;
                const pseudoGuild1 = tmpResult9.getPseudoGuild(id);
                if (pseudoGuild1 != null) {
                  const channels = pseudoGuild1.channels;
                  channels.containsChannel(channel);
                }
              }
              items4 = [channelId, null];
            }
            return items4;
          }
          const items5 = [id, null];
          items4 = items5;
        }
      }
      const guild = GuildStore.getGuild(id);
      let canAccessConjureResult = null != guild;
      if (canAccessConjureResult) {
        const tmpResult10 = ConjureUtils;
        canAccessConjureResult = tmpResult10.canAccessConjure(guild, "getChannelIdForGuildTransition");
      }
      if (canAccessConjureResult) {
        let items7;
        let returnProjectId = null;
        if (channelId === StaticChannelRoute.CONJURE_PROJECT) {
          returnProjectId = ConjureServerProjectRouteStore.getReturnProjectId(id);
        }
        if (null != returnProjectId) {
          const items6 = [StaticChannelRoute.CONJURE_PROJECT, returnProjectId];
          items7 = items6;
        } else {
          items7 = [CONJURE_PROJECT, null];
        }
        return items7;
      } else {
        const items8 = [id, null];
        return items8;
      }
    }
  }
}
