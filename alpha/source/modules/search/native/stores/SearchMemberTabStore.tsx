// Module ID: 13254
// Function ID: 13255
// Name: SearchMemberTabStore
// Dependencies: [5038, 1071, 8963, 5126, 6582, 504, 572, 2]

// Module 13254 (SearchMemberTabStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1071 */;
import GuildUtilsDefault from "GuildUtils" /* 6582 */;
import _modDef8963 from "module_8963" /* 8963 */;
import ChannelStore from "ChannelStore" /* 5038 */;
import size from "module_2" /* 2 */;

let results;

const Permissions = Constants.Permissions;
let closure_6 = [];
class GuildMemberSearchManager {
  constructor() {
    const obj = Object.create(new.target.prototype);
    obj.count = null;
    obj.isFetching = false;
    obj.searchQueryString = "";
    obj.targetChannelId = null;
    obj.results = [];
    obj.onAutocompleterResultsChange = function onAutocompleterResultsChange(arr, arg1) {
      let constants;
      let tmp = obj2;
      if (arg1 === obj2.searchQueryString) {
        tmp.isFetching = false;
        const items = [];
        const channel = ChannelStore.getChannel(tmp.targetChannelId);
        const item = arr.forEach((type) => {
          const tmp = closure_2_3;
          if (type.type === obj2(closure_2_3[2]).AutocompleterResultTypes.USER) {
            if (null != closure_1) {
              closure_2_2(tmp[3]);
            }
            items.push(type);
          }
        });
        tmp.results = items;
        if (tmp.searchQueryString.length > 0) {
          tmp.count = items.length;
        } else {
          tmp.count = null;
        }
        searchGuildMemberTabStoreImpl.emitChange();
      }
    };
    const items = [];
    const tmp2 = _modDef8963;
    items[0] = obj(8963).AutocompleterResultTypes.USER;
    obj.autocompleter = new tmp2(obj.onAutocompleterResultsChange, items, 50);
    const autocompleter = obj.autocompleter;
    new tmp2(obj.onAutocompleterResultsChange, items, 50);
    const searchContext = autocompleter.createSearchContext();
    return obj;
  }
  setAutocompleteOptions(arg0) {
    const autocompleter = this.autocompleter;
    autocompleter.setOptions(arg0);
  }
  teardown() {
    const autocompleter = this.autocompleter;
    autocompleter.clean();
  }
  search(arg0, targetChannelId, str) {
    this.targetChannelId = targetChannelId;
    this.isFetching = true;
    str = str.toLowerCase();
    const trimmed = str.trim();
    this.searchQueryString = trimmed;
    const obj = GuildUtilsDefault;
    const members = obj.requestMembers(arg0, trimmed, 50);
    const autocompleter = this.autocompleter;
    autocompleter.search(trimmed);
  }
  getResults() {
    return this.results;
  }
  getCount() {
    return this.count;
  }
  getIsFetching() {
    return this.isFetching;
  }
}
const prototype = GuildMemberSearchManager.prototype;
const map = new Map();
const Store = get_initializedDefault.Store;
class SearchGuildMemberTabStoreImpl extends Store {
  initialize() {
    this.waitFor(ChannelStore);
  }
  getResults(arg0) {
    const value = map.get(arg0);
    results = undefined;
    if (value != null) {
      results = value.getResults();
    }
    if (results == null) {
      results = closure_6;
    }
    return results;
  }
  getCount(arg0) {
    const value = map.get(arg0);
    let count;
    if (value != null) {
      count = value.getCount();
    }
    if (count == null) {
      count = null;
    }
    return count;
  }
  getIsFetching(arg0) {
    const value = map.get(arg0);
    let flag;
    if (value != null) {
      flag = value.getIsFetching();
    }
    if (flag == null) {
      flag = false;
    }
    return flag;
  }
}
const prototype2 = SearchGuildMemberTabStoreImpl.prototype;
SearchGuildMemberTabStoreImpl.displayName = "SearchGuildMemberTabStore";
let obj = {
  SEARCH_GUILD_MEMBER_TAB_SEARCH: function handleSearchGuildMemberTabSearch(arg0) {
    let channelId;
    let guildId;
    let id;
    let searchQueryString;
    let threadId;
    ({ id, guildId, threadId } = arg0);
    const obj = map;
    ({ channelId, searchQueryString } = arg0);
    let value = map.get(id);
    if (value == null) {
      const self3 = this;
      if (typeof GuildMemberSearchManager === "function") {
        const obj2 = Object.create(GuildMemberSearchManager.prototype);
        obj2.count = null;
        obj2.isFetching = false;
        obj2.searchQueryString = "";
        obj2.targetChannelId = null;
        obj2.results = [];
        obj2.onAutocompleterResultsChange = function onAutocompleterResultsChange(arr, arg1) {
          let constants;
          let tmp = obj2;
          if (arg1 === obj2.searchQueryString) {
            tmp.isFetching = false;
            const items = [];
            const channel = ChannelStore.getChannel(tmp.targetChannelId);
            const item = arr.forEach((type) => {
              const tmp = closure_2_3;
              if (type.type === obj2(closure_2_3[2]).AutocompleterResultTypes.USER) {
                if (null != closure_1) {
                  closure_2_2(tmp[3]);
                }
                items.push(type);
              }
            });
            tmp.results = items;
            if (tmp.searchQueryString.length > 0) {
              tmp.count = items.length;
            } else {
              tmp.count = null;
            }
            searchGuildMemberTabStoreImpl.emitChange();
          }
        };
        let tmp2 = importDefault;
        const tmp4 = _modDef8963;
        let items = [obj2(8963).AutocompleterResultTypes.USER];
        const self = this;
        const self2 = this;
        obj2.autocompleter = new tmp4(obj2.onAutocompleterResultsChange, items, 50);
        const autocompleter = obj2.autocompleter;
        const tmp42 = new tmp4(obj2.onAutocompleterResultsChange, items, 50);
        const searchContext = autocompleter.createSearchContext();
        value = obj2;
      } else {
        throw new TypeError("Trying to call a non-function");
      }
    }
    const result = obj.set(id, value);
    const setAutocompleteOptions = value.setAutocompleteOptions;
    const obj3 = { guild: guildId, strict: true, thread: threadId };
    const result1 = setAutocompleteOptions({ frecencyBoosters: true, allowSnowflake: true, userFilters: obj3 });
    value.search(guildId, channelId, searchQueryString);
  },
  SEARCH_GUILD_MEMBER_TAB_CLEANUP: function handleSearchGuildMemberTabCleanup(id) {
    id = id.id;
    const value = map.get(id);
    const obj = map;
    if (value != null) {
      value.teardown();
    }
    obj.delete(id);
  }
};
const searchGuildMemberTabStoreImpl = new SearchGuildMemberTabStoreImpl(DispatcherDefault, obj);
let result = size.fileFinishedImporting("modules/search/native/stores/SearchMemberTabStore.tsx");

export default searchGuildMemberTabStoreImpl;
