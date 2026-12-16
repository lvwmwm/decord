// Module ID: 21274
// Function ID: 21275
// Name: FavoritesPseudoGuild
// Dependencies: [5517, 18761, 5518, 1071, 1072, 18760, 1114, 2]

// Module 21274 (FavoritesPseudoGuild)
import Constants from "Constants" /* 1071 */;
import RouteConstants from "RouteConstants" /* 1072 */;
import intl2 from "intl" /* 1114 */;
import FavoritesGuildChannelList from "FavoritesGuildChannelList" /* 18760 */;
import createFavoritesGuildChannelRecord from "createFavoritesGuildChannelRecord" /* 18761 */;
import FavoriteStore from "FavoriteStore" /* 5517 */;
import FavoritesConstants from "FavoritesConstants" /* 5518 */;
import size from "module_2" /* 2 */;

let FAVORITES_RAW_GUILD_ID;
let closure_4;
let items;
let items1;
let obj2;
let obj3;
let closure_3 = createFavoritesGuildChannelRecord.createFavoritesGuildChannelRecord;
({ FAVORITES_GUILD_RECORD: closure_4, FAVORITES_RAW_GUILD_ID } = FavoritesConstants);
const SearchTypes = Constants.SearchTypes;
let obj = { identity: obj2, channels: obj3 };
obj2 = {
  id: RouteConstants.FAVORITES,
  aliases: items,
  getGuildRecord() {
    return React3;
  },
  getDisplayName() {
    const intl = intl2.intl;
    return intl.string(intl2.t.wMWyci);
  }
};
items = [FAVORITES_RAW_GUILD_ID];
obj3 = {
  stores: items1,
  containsChannel(channel) {
    return FavoriteStore.isChannelOrParentFavorited(channel);
  },
  getChannelList: function getFavoritesChannelList() {
    const obj = FavoritesGuildChannelList;
    return obj.computeFavoritesState();
  },
  getChannelRecords: function getFavoriteChannelRecords(fn) {
    const items = [];
    const favoriteChannels = FavoriteStore.getFavoriteChannels();
    for (const key10009 in favoriteChannels) {
      let tmp5 = fn(key10009);
      if (null == tmp5) {
        continue;
      } else {
        let arr = items.push(closure_3(favoriteChannels, favoriteChannels[key10009], tmp5));
        continue;
      }
      continue;
    }
    return items;
  },
  getCategoryRecords: function getFavoriteCategoryRecords() {
    const items = [];
    for (const key10006 in FavoriteStore.getFavoriteChannels()) {
      let categoryRecord = FavoriteStore.getCategoryRecord(key10006);
      if (null == categoryRecord) {
        continue;
      } else {
        let arr = items.push(categoryRecord);
        continue;
      }
      continue;
    }
    return items;
  },
  getSearchContext: function getFavoritesSearchContext(isPrivate) {
    if (null == isPrivate) {
      return null;
    } else if (isPrivate.isPrivate()) {
      return { type: SearchTypes.CHANNEL, channelId: isPrivate.id };
    } else {
      const guildId = isPrivate.getGuildId();
      let tmp2 = null;
      if (null != guildId) {
        tmp2 = { type: SearchTypes.GUILD_CHANNEL, guildId, channelId: isPrivate.id };
        const obj = { type: SearchTypes.GUILD_CHANNEL, guildId, channelId: isPrivate.id };
      }
      return tmp2;
    }
  }
};
items1 = [FavoriteStore];
const result = size.fileFinishedImporting("modules/favorites/FavoritesPseudoGuild.tsx");

export const favoritesDescriptor = obj;
