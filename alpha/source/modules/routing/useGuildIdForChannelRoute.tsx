// Module ID: 5868
// Function ID: 5869
// Name: useGuildIdForChannelRoute
// Dependencies: [5497, 5669, 1071, 504, 5171, 5502, 5869, 2]
// Exports: default, getGuildIdForDirectNavigation, getGuildIdForGenericRedirect, shouldOpenInFavoritesGuild

// Module 5868 (useGuildIdForChannelRoute)
import get_initialized from "get initialized" /* 504 */;
import Constants from "Constants" /* 1071 */;
import PseudoGuildLookup from "PseudoGuildLookup" /* 5171 */;
import FavoritesUtils from "FavoritesUtils" /* 5502 */;
import OpenInFavoritesGuildExperimentDefault from "OpenInFavoritesGuildExperiment" /* 5869 */;
import FavoriteStore from "FavoriteStore" /* 5497 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5669 */;
import size from "module_2" /* 2 */;

const FAVORITES = Constants.FAVORITES;
const result = size.fileFinishedImporting("modules/routing/useGuildIdForChannelRoute.tsx");

export default function useGuildIdForChannelRoute(getGuildId) {
  let guildId;
  const items = [SelectedGuildStore];
  const obj = get_initialized;
  let stateFromStores = obj.useStateFromStores(items, () => guildId.getGuildId());
  if (null == stateFromStores) {
    stateFromStores = getGuildId.getGuildId();
  }
  return stateFromStores;
};
export function getGuildIdForGenericRedirect(channel) {
  const obj = PseudoGuildLookup;
  const pseudoGuild = obj.getPseudoGuild(SelectedGuildStore.getGuildId());
  if (null != pseudoGuild) {
    let id;
    const channels = pseudoGuild.channels;
    if (channels.containsChannel(channel)) {
      id = pseudoGuild.identity.id;
    }
    return id;
  }
  id = channel.getGuildId();
}
export function shouldOpenInFavoritesGuild(channel2, QuickSwitcher) {
  const guildId = SelectedGuildStore.getGuildId();
  const obj = FavoritesUtils;
  const isFavoritesGuildIdResult = obj.isFavoritesGuildId(guildId);
  let tmp4 = !isFavoritesGuildIdResult && channel2.getGuildId() !== guildId;
  if (tmp4) {
    const favoriteGuildEnabled = FavoriteStore.favoriteGuildEnabled;
    let tmp5 = !favoriteGuildEnabled;
    const obj2 = FavoriteStore;
    if (favoriteGuildEnabled) {
      tmp5 = !obj2.isChannelOrParentFavorited(channel2);
    }
    let openInFavoritesGuild = !tmp5;
    if (openInFavoritesGuild) {
      const obj4 = { location: QuickSwitcher };
      const obj3 = OpenInFavoritesGuildExperimentDefault;
      openInFavoritesGuild = obj3.getConfig(obj4).openInFavoritesGuild;
    }
    tmp4 = openInFavoritesGuild;
  }
  return tmp4;
}
export function getGuildIdForDirectNavigation(channel, transitionToChannelFromDirectNavigation) {
  let id;
  const guildId = SelectedGuildStore.getGuildId();
  const obj2 = FavoritesUtils;
  const isFavoritesGuildIdResult = obj2.isFavoritesGuildId(guildId);
  let tmp5 = !isFavoritesGuildIdResult && channel.getGuildId() !== guildId;
  const obj = SelectedGuildStore;
  if (tmp5) {
    const favoriteGuildEnabled = FavoriteStore.favoriteGuildEnabled;
    let tmp6 = !favoriteGuildEnabled;
    const obj3 = FavoriteStore;
    if (favoriteGuildEnabled) {
      tmp6 = !obj3.isChannelOrParentFavorited(channel);
    }
    let openInFavoritesGuild = !tmp6;
    if (openInFavoritesGuild) {
      const obj5 = { location: transitionToChannelFromDirectNavigation };
      const obj4 = OpenInFavoritesGuildExperimentDefault;
      openInFavoritesGuild = obj4.getConfig(obj5).openInFavoritesGuild;
    }
    tmp5 = openInFavoritesGuild;
  }
  if (tmp5) {
    id = FAVORITES;
  } else {
    const tmp2Result = PseudoGuildLookup;
    const pseudoGuild = tmp2Result.getPseudoGuild(obj.getGuildId());
    if (null != pseudoGuild) {
      const channels = pseudoGuild.channels;
      if (channels.containsChannel(channel)) {
        id = pseudoGuild.identity.id;
      }
    }
    id = channel.getGuildId();
  }
  return id;
}
