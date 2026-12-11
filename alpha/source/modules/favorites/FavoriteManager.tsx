// Module ID: 20502
// Function ID: 20503
// Name: FavoriteManager
// Dependencies: [5, 502, 5094, 18453, 1071, 10794, 5116, 7619, 2]

// Module 20502 (FavoriteManager)
import Constants from "Constants" /* 1071 */;
import FavoritesUtils from "FavoritesUtils" /* 5116 */;
import FavoritesActionCreators from "FavoritesActionCreators" /* 10794 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import FavoriteStore from "FavoriteStore" /* 5094 */;
import FavoritesGuildSuggestionsStore from "FavoritesGuildSuggestionsStore" /* 18453 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7619 */;
import size from "module_2" /* 2 */;

let closure_1, closure_2;

let hasOwnProperty;
let metroRequire;
function handleChannelDelete(channel) {
  const id = channel.channel.id;
  const obj = FavoritesActionCreators;
  const result = obj.removeFavoriteChannel(id, { trackAnalytics: false });
}
function handleCategoryCollapse(id) {
  id = id.id;
  const obj = FavoritesActionCreators;
  const result = obj.setFavoriteCategoriesCollapsed(true, id);
}
function handleCategoryExpand(id) {
  id = id.id;
  const obj = FavoritesActionCreators;
  const result = obj.setFavoriteCategoriesCollapsed(false, id);
}
function handleCategoryCollapseAll(guildId) {
  guildId = guildId.guildId;
  const obj = FavoritesUtils;
  if (obj.isFavoritesGuildId(guildId)) {
    const tmpResult = FavoritesActionCreators;
    const result = tmpResult.setFavoriteCategoriesCollapsed(true);
  }
}
function handleCategoryExpandAll(guildId) {
  guildId = guildId.guildId;
  const obj = FavoritesUtils;
  if (obj.isFavoritesGuildId(guildId)) {
    const tmpResult = FavoritesActionCreators;
    const result = tmpResult.setFavoriteCategoriesCollapsed(false);
  }
}
function handleLogout() {
  metroRequire(hasOwnProperty);
}
function handleThreadMembersUpdate(arg0) {
  let addedMembers;
  let id;
  let removedMemberIds;
  ({ id, addedMembers, removedMemberIds } = arg0);
  const id1 = AuthenticationStore.getId();
  if (null != id1) {
    let hasItem;
    if (removedMemberIds != null) {
      hasItem = removedMemberIds.includes(id1);
    }
    if (true !== hasItem) {
      let someResult;
      if (addedMembers != null) {
        someResult = addedMembers.some((userId) => userId.userId === id1);
      }
      if (true === someResult) {
        const obj2 = FavoritesActionCreators;
        const result = obj2.autoAddJoinedThreadToFavorites(id);
        result.catch(NOOP);
      }
    } else {
      const obj = FavoritesActionCreators;
      const result1 = obj.removeFavoriteChannel(id, { trackAnalytics: false });
    }
  }
}
function handleThreadCreate(channel) {
  channel = channel.channel;
  let member;
  if (channel != null) {
    member = channel.member;
  }
  let tmp2 = null != member;
  if (tmp2) {
    const joinTimestamp = channel.member.joinTimestamp;
    let tmp3 = null != joinTimestamp;
    if (tmp3) {
      const _Date = Date;
      const _Date2 = Date;
      const self = this;
      const self2 = this;
      const timestamp = Date.now();
      const date = new Date(joinTimestamp);
      tmp3 = timestamp - date.getTime() < 60000;
    }
    tmp2 = tmp3;
  }
  if (tmp2) {
    const obj2 = FavoritesActionCreators;
    const result = obj2.autoAddJoinedThreadToFavorites(channel.id);
    result.catch(NOOP);
  }
}
function handleThreadMemberUpdate(joinTimestamp) {
  let id;
  let userId;
  joinTimestamp = joinTimestamp.joinTimestamp;
  ({ id, userId } = joinTimestamp);
  let tmp = AuthenticationStore.getId() === userId;
  if (tmp) {
    let tmp3 = null != joinTimestamp;
    if (tmp3) {
      const _Date = Date;
      const _Date2 = Date;
      const self = this;
      const self2 = this;
      const timestamp = Date.now();
      const date = new Date(joinTimestamp);
      tmp3 = timestamp - date.getTime() < 60000;
    }
    tmp = tmp3;
  }
  if (tmp) {
    const obj2 = FavoritesActionCreators;
    const result = obj2.autoAddJoinedThreadToFavorites(id);
    result.catch(NOOP);
  }
}
function handleThreadUpdate() {
  return obj(...arguments);
}
let actions = function _handleThreadUpdate() {
  const obj = _asyncToGenerator(async (arg0) => {
    let channel = arg0;
    let c4 = 0;
    let c5 = 0;
    let c3 = 0;
    const iter = (async (arg0, value) => {
      let obj2;
      let tmp14;
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              return { value, done: true };
            } else {
              closure_2 = tmp;
              closure_1 = tmp14;
              channel = undefined;
              channel = channel.channel;
              c4 = 1;
              c5 = 1;
              return { value: "format", done: null };
            }
          } else {
            if (1 === c4) {
              if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c5 = 3;
                return { value, done: true };
              } else if (channel.isArchivedThread()) {
                if (closure_130_4.isFavorite(channel.id)) {
                  c3 = 1;
                  c4 = 3;
                  c5 = 1;
                  const obj6 = { value: obj2.pruneInactiveFavoriteThreads(), done: false };
                  obj2 = closure_130_0(closure_130_1[5]);
                  return obj6;
                }
              }
            } else if (2 === c4) {
              c3 = 0;
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              c5 = 3;
              return { value, done: true };
            } else {
              c3 = 0;
            }
            c5 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp13) {
          tmp14 = c3;
          if (0 === c3) {
            c5 = 3;
            throw tmp13;
          } else {
            c4 = 2;
          }
        }
      }
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
({ NO_SUGGESTIONS: hasOwnProperty, setFavoritesGuildSuggestions: metroRequire } = FavoritesGuildSuggestionsStore);
const NOOP = Constants.NOOP;
class FavoriteManager extends AutomaticLifecycleManager {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    actions = { CHANNEL_DELETE: handleChannelDelete, CATEGORY_COLLAPSE: handleCategoryCollapse, CATEGORY_EXPAND: handleCategoryExpand, CATEGORY_COLLAPSE_ALL: handleCategoryCollapseAll, CATEGORY_EXPAND_ALL: handleCategoryExpandAll, LOGOUT: handleLogout, THREAD_CREATE: handleThreadCreate, THREAD_MEMBERS_UPDATE: handleThreadMembersUpdate, THREAD_MEMBER_UPDATE: handleThreadMemberUpdate, THREAD_UPDATE: handleThreadUpdate };
    applyArgumentsResult.actions = actions;
    return applyArgumentsResult;
  }
}
const favoriteManager = new FavoriteManager();
let result = size.fileFinishedImporting("modules/favorites/FavoriteManager.tsx");

export default favoriteManager;
