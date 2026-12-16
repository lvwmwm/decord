// Module ID: 5487
// Function ID: 5488
// Name: getGuildTransitionRoute
// Dependencies: [5488, 5494, 5162, 5241, 5174, 5214, 5495, 1071, 5168, 7834, 10737, 7821, 5182, 7807, 2]
// Exports: getGuildTransitionRoute

// Module 5487 (getGuildTransitionRoute)
import ChannelConstants from "ChannelConstants" /* 5168 */;
import PseudoGuildLookup from "PseudoGuildLookup" /* 5182 */;
import ConjureUtils from "ConjureUtils" /* 7807 */;
import SlayerStorefrontUtils from "SlayerStorefrontUtils" /* 7821 */;
import OnboardingHomeUtils from "OnboardingHomeUtils" /* 7834 */;
import canUseGuildSpace from "canUseGuildSpace" /* 10737 */;
import ConjureServerProjectRouteStore from "ConjureServerProjectRouteStore" /* 5488 */;
import GuildOnboardingStore from "GuildOnboardingStore" /* 5494 */;
import ChannelStore from "ChannelStore" /* 5162 */;
import GuildChannelStore from "GuildChannelStore" /* 5241 */;
import GuildStore from "GuildStore" /* 5174 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5214 */;
import PrivateChannelSortStore from "PrivateChannelSortStore" /* 5495 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let c10;
let c9;
({ ME: c9, WATERWHEELS: c10 } = Constants);
const StaticChannelRoute = ChannelConstants.StaticChannelRoute;
const CONJURE_PROJECT = StaticChannelRoute.CONJURE_PROJECT;
const result = size.fileFinishedImporting("modules/routing/getGuildTransitionRoute.tsx");

export function getGuildTransitionRoute(id) {
  if (id === authStore) {
    return [null, null];
  } else {
    const channelId = SelectedChannelStore.getChannelId(id);
    const defaultChannel = GuildChannelStore.getDefaultChannel(id);
    id = undefined;
    if (defaultChannel != null) {
      id = defaultChannel.id;
    }
    if (id == null) {
      let tmp3;
      if (id === React4) {
        const privateChannelIds = PrivateChannelSortStore.getPrivateChannelIds();
        let first;
        if (privateChannelIds.length > 0) {
          first = privateChannelIds[0];
        }
        tmp3 = first;
      }
      id = tmp3;
    }
    if (channelId === StaticChannelRoute.GUILD_ONBOARDING) {
      if (!GuildOnboardingStore.shouldShowOnboarding(id)) {
        const items = [id, null];
        return items;
      }
    }
    if (channelId === StaticChannelRoute.GUILD_HOME) {
      const obj = OnboardingHomeUtils;
      if (!obj.canSeeOnboardingHome(id)) {
        const items1 = [id, null];
        return items1;
      }
    }
    if (channelId === StaticChannelRoute.GUILD_SPACE) {
      let tmp26;
      const items2 = [, ];
      const obj5 = canUseGuildSpace;
      if (obj5.canUseGuildSpace(GuildStore.getGuild(id), "getChannelIdForGuildTransition")) {
        items2[0] = channelId;
        items2[1] = null;
        tmp26 = items2;
      } else {
        items2[0] = id;
        items2[1] = null;
        tmp26 = items2;
      }
      return tmp26;
    } else {
      if (channelId === StaticChannelRoute.GAME_SHOP) {
        const obj2 = SlayerStorefrontUtils;
        if (obj2.canSeeGameShop(id)) {
          const items3 = [channelId, null];
          return items3;
        }
      }
      if (channelId !== StaticChannelRoute.CONJURE) {
        if (channelId !== StaticChannelRoute.CONJURE_PROJECT) {
          const channel = ChannelStore.getChannel(channelId);
          if (null != channel) {
            if (!channel.isGuildVocal()) {
              const obj3 = PseudoGuildLookup;
              const pseudoGuild = obj3.getPseudoGuild(id);
              if (null != pseudoGuild) {
                let items4;
                const channels = pseudoGuild.channels;
                if (!channels.containsChannel(channel)) {
                  items4 = [id, null];
                }
                return items4;
              }
              const items5 = [channelId, null];
              items4 = items5;
            }
          }
          const items6 = [id, null];
          return items6;
        }
      }
      const guild = GuildStore.getGuild(id);
      let canAccessConjureResult = null != guild;
      if (canAccessConjureResult) {
        const obj4 = ConjureUtils;
        canAccessConjureResult = obj4.canAccessConjure(guild, "getChannelIdForGuildTransition");
      }
      if (canAccessConjureResult) {
        let items8;
        let returnProjectId = null;
        if (channelId === StaticChannelRoute.CONJURE_PROJECT) {
          returnProjectId = ConjureServerProjectRouteStore.getReturnProjectId(id);
        }
        if (null != returnProjectId) {
          const items7 = [StaticChannelRoute.CONJURE_PROJECT, returnProjectId];
          items8 = items7;
        } else {
          items8 = [CONJURE_PROJECT, null];
        }
        return items8;
      } else {
        const items9 = [id, null];
        return items9;
      }
    }
  }
}
