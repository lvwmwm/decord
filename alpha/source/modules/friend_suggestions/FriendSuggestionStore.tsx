// Module ID: 10015
// Function ID: 10016
// Name: FriendSuggestionStore
// Dependencies: [1411, 1392, 1071, 12, 10016, 10017, 504, 572, 2]
// Exports: transformFriendSuggestions

// Module 10015 (FriendSuggestionStore)
import _modDef12 from "module_12" /* 12 */;
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1071 */;
import FriendSuggestionActionCreatorsDefault from "FriendSuggestionActionCreators" /* 10016 */;
import maybeDispatchDevOnlyDummyFriendSuggestionsDefault from "maybeDispatchDevOnlyDummyFriendSuggestions" /* 10017 */;
import UserRecord from "UserRecord" /* 1411 */;
import UserStore from "UserStore" /* 1392 */;
import size from "module_2" /* 2 */;

let closure_5;

const f100380 = (reasons) => {
  let constants;
  reasons = reasons.reasons;
  return reasons.some((platform_type) => platform_type.platform_type === constants.STEAM);
};
const f100381 = function(contact_names) {
  let name;
  let tmp7;
  if (null != contact_names.contact_names) {
    if (contact_names.contact_names.length >= 2) {
      contact_names = contact_names.contact_names;
      const substr = contact_names.slice(0, 2);
    }
    obj = { key: contact_names.suggested_user.id, name, user: tmp7, mutualFriendsCount: contact_names.mutual_friends_count, contactNames: [], reasons: contact_names.reasons };
    const obj2 = _modDef12;
    const firstResult = obj2.first(contact_names.reasons);
    name = undefined;
    if (firstResult != null) {
      name = firstResult.name;
    }
    const self = this;
    const self2 = this;
    tmp7 = new UserRecord(contact_names.suggested_user);
    return obj;
  }
};
const f100382 = (key) => key.key;
const PlatformTypes = Constants.PlatformTypes;
const hasOwnProperty = {};
let length = 0;
let c7 = false;
let c8 = false;
let c9 = false;
let c10 = false;
let c11 = null;
let closure_12 = [];
let obj = {};
let accountId = null;
let closure_15 = obj;
const Store = get_initializedDefault.Store;
class FriendSuggestionStore extends Store {
  initialize() {
    this.waitFor(UserStore);
  }
  getSteamSuggestions() {
    return closure_12;
  }
  getSteamMatches(arg0) {
    return arg0 === accountId ? closure_15 : obj;
  }
  hasLoaded() {
    return c9;
  }
  hasFetchError() {
    return c10;
  }
  isFetching() {
    return c7;
  }
  getSuggestionCount() {
    return length;
  }
  getSuggestions() {
    const entries = Object.entries(closure_5);
    return entries.map((item) => {
      let tmp;
      [, tmp] = item;
      return tmp;
    });
  }
  getSuggestion(id) {
    return closure_5[id];
  }
}
const prototype = FriendSuggestionStore.prototype;
FriendSuggestionStore.displayName = "FriendSuggestionStore";
let obj2 = {
  CONNECTION_OPEN: function handleConnectionOpen(friendSuggestionCount) {
    c11 = null;
    closure_5 = {};
    closure_12 = [];
    accountId = null;
    closure_15 = obj;
    c7 = false;
    c8 = false;
    c10 = false;
    friendSuggestionCount = friendSuggestionCount.friendSuggestionCount;
    c9 = 0 === friendSuggestionCount;
    if (friendSuggestionCount > 0) {
      c8 = true;
      const tmp5 = !c7 && true;
      if (tmp5) {
        c7 = true;
        c8 = false;
        obj = FriendSuggestionActionCreatorsDefault;
        const response = obj.fetch();
      }
    } else {
      maybeDispatchDevOnlyDummyFriendSuggestionsDefault();
    }
  },
  LOGOUT: function handleLogout() {
    c11 = null;
    closure_5 = {};
    closure_12 = [];
    accountId = null;
    closure_15 = obj;
    c7 = false;
    c8 = false;
    c9 = false;
    c10 = false;
  },
  STEAM_FRIEND_MATCHES_SUCCESS: function handleSteamFriendMatchesSuccess(userId) {
    const currentUser = UserStore.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    if (id !== userId.userId) {
      return false;
    } else {
      accountId = userId.accountId;
      const _Object = Object;
      const matches = userId.matches;
      closure_15 = Object.fromEntries(matches.map((suggested_user_id) => {
        const items = [suggested_user_id.suggested_user_id, suggested_user_id];
        return items;
      }));
    }
  },
  LOAD_FRIEND_SUGGESTIONS: function handleLoadFriendSuggestions(requestId) {
    requestId = requestId.requestId;
    c7 = true;
    c10 = false;
  },
  FRIEND_SUGGESTION_CREATE: function handleFriendSuggestionCreate(suggestion) {
    let name;
    let tmp7;
    suggestion = suggestion.suggestion;
    if (null != suggestion.contact_names) {
      if (suggestion.contact_names.length >= 2) {
        const contact_names = suggestion.contact_names;
        const substr = contact_names.slice(0, 2);
      }
      obj = { key: suggestion.suggested_user.id, name, user: tmp7, mutualFriendsCount: suggestion.mutual_friends_count, contactNames: [], reasons: suggestion.reasons };
      const obj2 = _modDef12;
      const firstResult = obj2.first(suggestion.reasons);
      name = undefined;
      if (firstResult != null) {
        name = firstResult.name;
      }
      const self = this;
      const self2 = this;
      const obj3 = {};
      tmp7 = new UserRecord(suggestion.suggested_user);
      const merged = Object.assign(closure_5);
      obj3[obj.key] = obj;
      closure_5 = obj3;
      const _Object = Object;
      const values = Object.values(closure_5);
      closure_12 = values.filter(f100380);
    }
  },
  FRIEND_SUGGESTION_DELETE: function handleFriendSuggestionDelete(arg0) {
    const diff = length - 1;
    length = Math.max(0, diff);
    delete closure_5[arg0.suggestedUserId];
    const values = Object.values(closure_5);
    closure_12 = values.filter(f100380);
  },
  LOAD_FRIEND_SUGGESTIONS_SUCCESS: function handleLoadFriendSuggestionsSuccess(requestId) {
    if (null != requestId.requestId) {
      if (requestId.requestId !== c11) {
        return false;
      } else {
        c11 = null;
      }
    }
    c7 = false;
    c9 = true;
    c10 = false;
    const suggestions = requestId.suggestions;
    obj = _modDef12;
    const chainResult = obj.chain(suggestions);
    const mapped = chainResult.map(f100381);
    const iter = mapped.keyBy(f100382);
    closure_5 = iter.value();
    const values = Object.values(closure_5);
    closure_12 = values.filter(f100380);
    const obj3 = _modDef12;
    obj3.keys(closure_5).length;
  },
  LOAD_FRIEND_SUGGESTIONS_FAILURE: function handleLoadFriendSuggestionsFailure(requestId) {
    if (null != requestId.requestId) {
      if (requestId.requestId !== c11) {
        return false;
      } else {
        c11 = null;
      }
    }
    c7 = false;
    c10 = true;
  }
};
const friendSuggestionStore = new FriendSuggestionStore(DispatcherDefault, obj2);
const result = size.fileFinishedImporting("modules/friend_suggestions/FriendSuggestionStore.tsx");

export default friendSuggestionStore;
export function transformFriendSuggestions(arg0) {
  obj = _modDef12;
  const chainResult = obj.chain(arg0);
  const mapped = chainResult.map(f100381);
  const iter = mapped.keyBy(f100382);
  return iter.value();
}
