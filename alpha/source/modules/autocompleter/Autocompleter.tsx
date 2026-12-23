// Module ID: 9222
// Function ID: 9223
// Name: Autocompleter
// Dependencies: [7944, 9223, 5327, 5338, 1392, 6793, 6267, 9224, 5229, 6797, 9226, 9230, 2162, 6021, 6025, 2077, 1384, 12, 6796, 2]

// Module 9222 (Autocompleter)
import _modDef12 from "module_12" /* 12 */;
import URLUtilsDefault from "URLUtils" /* 1384 */;
import _modDef2077 from "module_2077" /* 2077 */;
import StringUtils from "StringUtils" /* 2162 */;
import UserSettingsProtoActionCreators from "UserSettingsProtoActionCreators" /* 5229 */;
import GuildChannelStore from "GuildChannelStore" /* 5327 */;
import findCodedLinks from "findCodedLinks" /* 6021 */;
import CodedLink from "CodedLink" /* 6025 */;
import AutocompleteUtils from "AutocompleteUtils" /* 6267 */;
import autocompleter_AutocompleterConstants from "autocompleter/AutocompleterConstants" /* 6793 */;
import sortByMatchScoreDefault from "sortByMatchScore" /* 6796 */;
import GuildUtilsDefault from "GuildUtils" /* 6797 */;
import UserSearchManagerDefault from "UserSearchManager" /* 9224 */;
import ThreadMemberListStore from "ThreadMemberListStore" /* 7944 */;
import LinkRecord from "LinkRecord" /* 9223 */;
import RelationshipStore from "RelationshipStore" /* 5338 */;
import UserStore from "UserStore" /* 1392 */;
import size from "module_2" /* 2 */;

const AutocompleteUtilsDefault = AutocompleteUtils;
let _require, dependencyMap, set;

function getAutocompleterBoosterMap(USER, options) {
  let boosterMap;
  if (options.frecencyBoosters) {
    const obj2 = AutocompleteUtils;
    boosterMap = obj2.getBoosterMap(USER);
  } else {
    boosterMap = {};
  }
  return boosterMap;
}
const GUILD_VOCAL_CHANNELS_KEY = GuildChannelStore.GUILD_VOCAL_CHANNELS_KEY;
const AutocompleterResultTypes = autocompleter_AutocompleterConstants.AutocompleterResultTypes;
const React4 = Object.freeze({});
let result = size.fileFinishedImporting("modules/autocompleter/Autocompleter.tsx");
class Autocompleter {
  constructor(onResultsChange, items1) {
    let num = arg2;
    if (arg2 === undefined) {
      num = 100;
    }
    let tmp = arg3;
    if (arg3 === undefined) {
      tmp = options;
    }
    let num2 = arg4;
    if (arg4 === undefined) {
      num2 = 0;
    }
    const obj = Object.create(new.target.prototype);
    obj.query = "";
    obj.options = options;
    obj.results = [];
    obj._userResults = [];
    obj._groupDMResults = [];
    obj._textChannelResults = [];
    obj._voiceChannelResults = [];
    obj._guildResults = [];
    obj._applicationResults = [];
    obj._gameProfileResults = [];
    obj._linkResults = [];
    obj._inAppNavigations = [];
    obj._userBlacklist = null;
    obj._refetched = false;
    obj._searchId = 0;
    obj._dispatchedSearchId = 0;
    obj._pendingUserQuery = null;
    obj.parseUserResults = function parseUserResults(results) {
      let comparator;
      let obj3;
      let score;
      let tmp26;
      results = results.results;
      const query = results.query;
      if (obj._include(AutocompleterResultTypes.USER)) {
        if (!obj._isAsyncSearch()) {
          let tmp4 = query === obj._pendingUserQuery;
          if (tmp4) {
            const userSearchContext = obj.userSearchContext;
            let hasQueuedQueryResult;
            if (userSearchContext != null) {
              hasQueuedQueryResult = userSearchContext.hasQueuedQuery();
            }
            tmp4 = true !== hasQueuedQueryResult;
          }
          if (tmp4) {
            obj._pendingUserQuery = null;
          }
          obj._userResults = [];
          const iter = results[Symbol.iterator]();
          const nextResult = iter.next();
          while (iter !== undefined) {
            ({ score, comparator } = nextResult);
            let user = UserStore.getUser(nextResult.id);
            if (null != user) {
              let _userResults = obj._userResults;
              let obj2 = { type: AutocompleterResultTypes.USER, record: tmp18, score: obj3.calculateScore(score), comparator: tmp26 };
              let push = _userResults.push;
              obj3 = AutocompleteUtils;
              tmp26 = comparator;
              let arr = push(obj2);
            }
            continue;
          }
          const result = obj._willRefetchIfSingleCategoryResults();
          const tmp30 = !result && obj4._userResults.length > obj4._limit;
          if (tmp30) {
            obj._userResults.length = obj._limit;
          }
          if (result) {
            const result1 = obj4.refetchIfSingleCategoryResults();
          }
          obj.updateAllResults();
        }
      }
    };
    obj.updateAllResults = function updateAllResults() {
      clearTimeout(obj._asyncTimeout);
      const items = [];
      const tmp3 = _modDef12;
      HermesBuiltin.arraySpread(items, obj._inAppNavigations, HermesBuiltin.arraySpread(items, obj._linkResults, HermesBuiltin.arraySpread(items, obj._gameProfileResults, HermesBuiltin.arraySpread(items, obj._guildResults, HermesBuiltin.arraySpread(items, obj._voiceChannelResults, HermesBuiltin.arraySpread(items, obj._textChannelResults, HermesBuiltin.arraySpread(items, obj._groupDMResults, HermesBuiltin.arraySpread(items, obj._userResults, 0))))))));
      const tmp3Result = tmp3(items);
      const uniqByResult = tmp3Result.uniqBy((type) => "" + type.type + "-" + type.record.id);
      const iter = uniqByResult.sort(sortByMatchScoreDefault);
      obj.results = iter.value();
      obj.onResultsChange(obj.results, obj.query);
    };
    obj.onResultsChange = onResultsChange;
    obj.setOptions(tmp, true);
    obj._limit = num;
    obj._refetchForSingleCategoryLimit = num2;
    const searchContext = obj.createSearchContext();
    obj.setResultTypes(items1);
    return obj;
  }
  createSearchContext() {
    const self = this;
    if (null == this.userSearchContext) {
      const obj = UserSearchManagerDefault;
      self.userSearchContext = obj.getUserSearchContext(self.parseUserResults, self._limit);
    }
  }
  setLimit(_limit) {
    const self = this;
    const userSearchContext = this.userSearchContext;
    this._limit = _limit;
    if (null != userSearchContext) {
      userSearchContext.setLimit(_limit);
    }
    if (self._userResults.length > self._limit) {
      self._userResults.length = self._limit;
    }
    if (self._groupDMResults.length > self._limit) {
      self._groupDMResults.length = self._limit;
    }
    if (self._textChannelResults.length > self._limit) {
      self._textChannelResults.length = self._limit;
    }
    if (self._voiceChannelResults.length > self._limit) {
      self._voiceChannelResults.length = self._limit;
    }
    if (self._guildResults.length > self._limit) {
      self._guildResults.length = self._limit;
    }
    if (self._applicationResults.length > self._limit) {
      self._applicationResults.length = self._limit;
    }
    if (self._gameProfileResults.length > self._limit) {
      self._gameProfileResults.length = self._limit;
    }
    if (self._linkResults.length > self._limit) {
      self._linkResults.length = self._limit;
    }
    if (self._inAppNavigations.length > self._limit) {
      self._inAppNavigations.length = self._limit;
    }
  }
  setRefetchForSingleCategoryLimit(_refetchForSingleCategoryLimit) {
    this._refetchForSingleCategoryLimit = _refetchForSingleCategoryLimit;
  }
  setResultTypes(items1) {
    set = null;
    if (null != items1) {
      const _Set = Set;
      const self = this;
      const self2 = this;
      set = new Set(items1);
    }
    const self3 = this;
    this.resultTypes = set;
    if (!this._include(AutocompleterResultTypes.USER)) {
      self3._pendingUserQuery = null;
    }
    self3._userResults = self3._include(AutocompleterResultTypes.USER) ? self3._userResults : [];
    self3._groupDMResults = self3._include(AutocompleterResultTypes.GROUP_DM) ? self3._groupDMResults : [];
    self3._textChannelResults = self3._include(AutocompleterResultTypes.TEXT_CHANNEL) ? self3._textChannelResults : [];
    self3._voiceChannelResults = self3._include(AutocompleterResultTypes.VOICE_CHANNEL) ? self3._voiceChannelResults : [];
    self3._guildResults = self3._include(AutocompleterResultTypes.GUILD) ? self3._guildResults : [];
    self3._applicationResults = self3._include(AutocompleterResultTypes.APPLICATION) ? self3._applicationResults : [];
    self3._gameProfileResults = self3._include(AutocompleterResultTypes.GAME_PROFILE) ? self3._gameProfileResults : [];
    self3._linkResults = self3._include(AutocompleterResultTypes.LINK) ? self3._linkResults : [];
    self3._inAppNavigations = self3._include(AutocompleterResultTypes.IN_APP_NAVIGATION) ? self3._inAppNavigations : [];
  }
  _include(USER) {
    let hasItem = null == this.resultTypes;
    if (!hasItem) {
      const resultTypes = tmp.resultTypes;
      hasItem = resultTypes.has(USER);
    }
    return hasItem;
  }
  _isAsyncSearch() {
    let _includeResult = this._include(AutocompleterResultTypes.USER);
    if (_includeResult) {
      options = this.options;
      let thread;
      if (options != null) {
        const userFilters = options.userFilters;
        if (userFilters != null) {
          thread = userFilters.thread;
        }
      }
      _includeResult = null != thread;
    }
    return _includeResult;
  }
  setOptions(arg0) {
    let flag = arg1;
    if (arg1 === undefined) {
      flag = false;
    }
    const self = this;
    let tmp = arg0;
    if (flag) {
      const obj = {};
      const merged = Object.assign(self.options);
      const merged1 = Object.assign(arg0);
      tmp = obj;
    }
    self.options = tmp;
    if (null != self.options.blacklist) {
      const _Array = Array;
      const arr = Array.from(self.options.blacklist);
      const mapped = arr.map((item) => {
        let str = "";
        if (item.startsWith("user:")) {
          str = item.replace("user:", "");
        }
        return str;
      });
      self._userBlacklist = mapped.filter((item) => "" !== item);
    } else {
      self._userBlacklist = null;
    }
  }
  _willRefetchIfSingleCategoryResults() {
    const self = this;
    const _refetched = this._refetched || self._refetchForSingleCategoryLimit <= 5;
    let tmp = !_refetched;
    if (tmp) {
      let tmp3 = null == self.options.voiceChannelGuildFilter && null == self.options.userFilters;
      if (tmp3) {
        const items = [, , , , , , , , ];
        ({ _userResults: arr[0], _groupDMResults: arr[1], _textChannelResults: arr[2], _voiceChannelResults: arr[3], _guildResults: arr[4], _applicationResults: arr[5], _gameProfileResults: arr[6], _linkResults: arr[7], _inAppNavigations: arr[8] } = self);
        tmp3 = 1 === items.filter((item) => item.length > 0).length;
      }
      tmp = tmp3;
    }
    return tmp;
  }
  refetchIfSingleCategoryResults() {
    const self = this;
    if (this._willRefetchIfSingleCategoryResults()) {
      self._refetched = true;
      const query = self.query;
      if (self._userResults.length > 0) {
        self.queryUsers(query, null, self._refetchForSingleCategoryLimit);
      } else if (self._groupDMResults.length > 0) {
        self._groupDMResults = self.queryGroupDMs(query, self._refetchForSingleCategoryLimit);
      } else if (self._textChannelResults.length > 0) {
        self._textChannelResults = self.queryTextChannels(query, self._refetchForSingleCategoryLimit);
      } else if (self._voiceChannelResults.length > 0) {
        self._voiceChannelResults = self.queryVoiceChannels(query, self._refetchForSingleCategoryLimit);
      } else if (self._guildResults.length > 0) {
        self._guildResults = self.queryGuilds(query, self._refetchForSingleCategoryLimit);
      } else if (self._applicationResults.length > 0) {
        self._applicationResults = self.queryApplications(query, self._refetchForSingleCategoryLimit);
      } else if (self._gameProfileResults.length > 0) {
        self._gameProfileResults = self.queryGameProfiles(query, self._refetchForSingleCategoryLimit);
      } else if (self._linkResults.length > 0) {
        self._linkResults = self.queryLink(query, self._refetchForSingleCategoryLimit);
      } else if (self._inAppNavigations.length > 0) {
        self._inAppNavigations = self.queryInAppNavigations(query, self._refetchForSingleCategoryLimit);
      }
    }
  }
  search(query, arg1) {
    let closure_2;
    const self = this;
    let closure_1 = query;
    dependencyMap = arg1;
    this.query = query;
    this._refetched = false;
    const sum = this._searchId + 1;
    this._searchId = sum;
    const require = sum;
    if ("" === query.trim()) {
      self.clear();
      self._dispatchedSearchId = sum;
      self.updateAllResults();
    } else {
      let ifNecessary;
      if (self.options.frecencyBoosters) {
        const FrecencyUserSettingsActionCreators = UserSettingsProtoActionCreators.FrecencyUserSettingsActionCreators;
        ifNecessary = FrecencyUserSettingsActionCreators.loadIfNecessary();
      } else {
        ifNecessary = Promise.resolve();
      }
      ifNecessary.finally(() => {
        if (require === self._searchId) {
          self.queryUsers(query, closure_2, self._limit);
          self._groupDMResults = self.queryGroupDMs(query, self._limit);
          self._textChannelResults = self.queryTextChannels(query, self._limit);
          self._voiceChannelResults = self.queryVoiceChannels(query, self._limit);
          self._guildResults = self.queryGuilds(query, self._limit);
          self._applicationResults = self.queryApplications(query, self._limit);
          self._gameProfileResults = self.queryGameProfiles(query, self._limit);
          self._inAppNavigations = self.queryInAppNavigations(query, self._limit);
          self._dispatchedSearchId = tmp;
          if (self._isAsyncSearch()) {
            const _clearTimeout = clearTimeout;
            clearTimeout(self._asyncTimeout);
            const _setTimeout = setTimeout;
            self._asyncTimeout = setTimeout(self.updateAllResults, 300);
          } else if (!self._include(AutocompleterResultTypes.USER)) {
            self.updateAllResults();
          }
        }
      });
    }
  }
  clear() {
    const self = this;
    const userSearchContext = this.userSearchContext;
    if (null != userSearchContext) {
      userSearchContext.clearQuery();
    }
    self._pendingUserQuery = null;
    self.results = [];
    self._userResults = [];
    self._groupDMResults = [];
    self._textChannelResults = [];
    self._voiceChannelResults = [];
    self._guildResults = [];
    self._applicationResults = [];
    self._gameProfileResults = [];
    self._linkResults = [];
    self._inAppNavigations = [];
  }
  clean() {
    this.clear();
    this.destroy();
    this.query = "";
    this.updateAllResults();
  }
  pause() {
    const userSearchContext = this.userSearchContext;
    if (userSearchContext != null) {
      const unsubscribe = userSearchContext.unsubscribe;
      if (unsubscribe != null) {
        unsubscribe();
      }
    }
  }
  resume() {
    const userSearchContext = this.userSearchContext;
    if (userSearchContext != null) {
      const subscribe = userSearchContext.subscribe;
      if (subscribe != null) {
        const subscription = subscribe();
      }
    }
  }
  destroy() {
    const userSearchContext = this.userSearchContext;
    if (null != userSearchContext) {
      userSearchContext.destroy();
      tmp.userSearchContext = null;
    }
  }
  queryTextChannels(query, _limit) {
    const self = this;
    if (this._include(AutocompleterResultTypes.TEXT_CHANNEL)) {
      let boosterMap;
      if (self.options.frecencyBoosters) {
        const obj2 = AutocompleteUtils;
        boosterMap = obj2.getBoosterMap(tmp);
      } else {
        boosterMap = {};
      }
      options = self.options;
      const blacklist = options.blacklist;
      let fn;
      const allowSnowflake = options.allowSnowflake;
      if (null != blacklist) {
        fn = (id) => !blacklist.has("channel:" + id.id);
      }
      const obj = { query, guildId: null, limit: _limit, fuzzy: true, allowSnowflake, filter: fn, boosters: boosterMap };
      const obj3 = AutocompleteUtilsDefault;
      return obj3.queryChannels(obj);
    } else {
      return [];
    }
  }
  queryVoiceChannels(query, _limit) {
    let allowSnowflake;
    let voiceChannelGuildFilter;
    const self = this;
    if (this._include(AutocompleterResultTypes.VOICE_CHANNEL)) {
      let boosterMap;
      ({ allowSnowflake, voiceChannelGuildFilter } = self.options);
      if (self.options.frecencyBoosters) {
        const obj2 = AutocompleteUtils;
        boosterMap = obj2.getBoosterMap(tmp);
      } else {
        boosterMap = {};
      }
      const obj = { query, guildId: voiceChannelGuildFilter, limit: _limit, fuzzy: true, type: GUILD_VOCAL_CHANNELS_KEY, allowSnowflake, boosters: boosterMap };
      const obj3 = AutocompleteUtilsDefault;
      return obj3.queryChannels(obj);
    } else {
      return [];
    }
  }
  queryGuilds(query, limit) {
    const self = this;
    if (this._include(AutocompleterResultTypes.GUILD)) {
      let boosterMap;
      if (self.options.frecencyBoosters) {
        const obj2 = AutocompleteUtils;
        boosterMap = obj2.getBoosterMap(tmp);
      } else {
        boosterMap = {};
      }
      options = self.options;
      const blacklist = options.blacklist;
      let fn;
      const allowSnowflake = options.allowSnowflake;
      if (null != blacklist) {
        fn = (id) => !blacklist.has("guild:" + id.id);
      }
      const obj = { query, limit, fuzzy: true, filter: fn, boosters: boosterMap, allowSnowflake };
      const obj3 = AutocompleteUtilsDefault;
      return obj3.queryGuilds(obj);
    } else {
      return [];
    }
  }
  queryUsers(_pendingUserQuery, arg1, limit) {
    const self = this;
    const userSearchContext = this.userSearchContext;
    if (null != userSearchContext) {
      const tmp = AutocompleterResultTypes;
      if (self._include(AutocompleterResultTypes.USER)) {
        options = self.options;
        const userFilters = options.userFilters;
        const allowSnowflake = options.allowSnowflake;
        const tmp3 = getAutocompleterBoosterMap(tmp.USER, self.options);
        let thread;
        if (userFilters != null) {
          thread = userFilters.thread;
        }
        if (null == thread) {
          if (undefined !== arg1) {
            const obj4 = GuildUtilsDefault;
            const members = obj4.requestMembers(arg1, _pendingUserQuery, 100);
          }
          userSearchContext.setLimit(limit);
          self._pendingUserQuery = _pendingUserQuery;
          const obj3 = { query: _pendingUserQuery, filters: userFilters, blacklist: self._userBlacklist, boosters: tmp3 };
          userSearchContext.setQuery(obj3);
        } else {
          userSearchContext.clearQuery();
          self._pendingUserQuery = null;
          const memberListSections = ThreadMemberListStore.getMemberListSections(userFilters.thread);
          const items = [];
          for (const key10021 in memberListSections) {
            let tmp31 = memberListSections[key10021];
            let userIds = tmp31.userIds;
            for (const item10023 of userIds) {
              let tmp8 = item10023;
              let friends;
              if (userFilters != null) {
                friends = userFilters.friends;
              }
              if (friends) {
                friends = !RelationshipStore.isFriend(tmp8);
              }
              if (!friends) {
                let _userBlacklist = self._userBlacklist;
                let hasItem;
                if (_userBlacklist != null) {
                  hasItem = _userBlacklist.includes(tmp8);
                }
                friends = hasItem;
              }
              if (!friends) {
                let obj = { userId: tmp8, nick: displayName };
                let tmp15 = tmp31.usersById[tmp8];
                let displayName;
                let push = items.push;
                if (tmp15 != null) {
                  displayName = tmp15.displayName;
                }
                let arr = push(obj);
              }
              continue;
            }
          }
          const obj5 = { query: _pendingUserQuery, users: items, limit, boosters: tmp3, allowSnowflake };
          const obj2 = AutocompleteUtilsDefault;
          self._userResults = obj2.queryUsers(obj5);
        }
      }
    }
    self._pendingUserQuery = null;
  }
  queryGroupDMs(query, limit) {
    const self = this;
    if (this._include(AutocompleterResultTypes.GROUP_DM)) {
      let boosterMap;
      const blacklist = self.options.blacklist;
      if (self.options.frecencyBoosters) {
        const obj2 = AutocompleteUtils;
        boosterMap = obj2.getBoosterMap(tmp);
      } else {
        boosterMap = {};
      }
      let fn;
      if (null != blacklist) {
        fn = (id) => !blacklist.has("channel:" + id.id);
      }
      const obj = { query, limit, fuzzy: true, filter: fn, boosters: boosterMap };
      const obj3 = AutocompleteUtilsDefault;
      return obj3.queryGroupDMs(obj);
    } else {
      return [];
    }
  }
  queryApplications(query, limit) {
    let queryApplicationsResult;
    if (this._include(AutocompleterResultTypes.APPLICATION)) {
      const obj2 = { query, limit, fuzzy: true };
      const obj = AutocompleteUtilsDefault;
      queryApplicationsResult = obj.queryApplications(obj2);
    } else {
      queryApplicationsResult = [];
    }
    return queryApplicationsResult;
  }
  queryGameProfiles(query, _limit) {
    let closure_0;
    if (this._include(AutocompleterResultTypes.GAME_PROFILE)) {
      let obj = require("queryGamesAutocomplete");
      let result = obj.queryGamesAutocomplete(query, require("GameSearchFilterGroup").GameSearchFilterGroup.DEFAULT);
      if (result == null) {
        result = [];
      }
      _require = query.toLocaleLowerCase();
      const substr = result.slice(0, _limit);
      return substr.map((record, index) => {
        let calculateScore;
        let name;
        let obj2;
        const obj = { type: AutocompleterResultTypes.GAME_PROFILE, record, score: calculateScore(obj2.getGameProfileMatchTier(record.name, closure_0, index)), comparator: null, sortable: name.toLocaleLowerCase() };
        calculateScore = AutocompleteUtils.calculateScore;
        AutocompleteUtils;
        ({ name: obj.comparator, name } = record);
        obj2 = AutocompleteUtils;
        return obj;
      });
    } else {
      return [];
    }
  }
  refreshGameProfiles() {
    const self = this;
    const obj = StringUtils;
    let _includeResult = !obj.isNullOrEmpty(str.trim());
    obj.isNullOrEmpty(this.query.trim());
    if (_includeResult) {
      _includeResult = self._include(AutocompleterResultTypes.GAME_PROFILE);
    }
    if (_includeResult) {
      self._gameProfileResults = self.queryGameProfiles(self.query, self._limit);
      self.updateAllResults();
    }
  }
  queryLink(query) {
    let hostname;
    let pathname;
    let tmp3Result;
    let tmp3Result2;
    if (this._include(AutocompleterResultTypes.LINK)) {
      const obj = findCodedLinks;
      const findCodedLinkResult = obj.findCodedLink(query);
      let type;
      if (findCodedLinkResult != null) {
        type = findCodedLinkResult.type;
      }
      if (type === CodedLink.CodedLinkType.INVITE) {
        const obj2 = { type: AutocompleterResultTypes.LINK, record: LinkRecord.fromInviteCode(findCodedLinkResult.code), score: tmp3Result.calculateScore(11) };
        const items = [obj2];
        tmp3Result = AutocompleteUtils;
        return items;
      } else {
        const obj8 = _modDef2077;
        const sanitizeUrlResult = obj8.sanitizeUrl(query);
        try {
          const _URL = URL;
          const self = this;
          const self2 = this;
          const uRL = new URL(sanitizeUrlResult);
          ({ pathname, hostname } = uRL);
          let str = "";
          if (undefined !== hostname) {
            str = hostname;
          }
          const host = uRL.host;
          const tmp15Result = URLUtilsDefault;
          let isDiscordHostnameResult = tmp15Result.isDiscordHostname(str);
          if (!isDiscordHostnameResult) {
            const _window = window;
            isDiscordHostnameResult = window.location.host === host;
          }
          if (null !== pathname) {
            if (isDiscordHostnameResult) {
              let items2;
              const tmp15Result2 = URLUtilsDefault;
              if (tmp15Result2.isAppRoute(pathname)) {
                const obj3 = { type: AutocompleterResultTypes.LINK, record: LinkRecord.fromPath(pathname), score: tmp3Result2.calculateScore(11) };
                const items1 = [obj3];
                items2 = items1;
                tmp3Result2 = AutocompleteUtils;
              }
              return items2;
            }
          }
          items2 = [];
        } catch (err) {
          return [];
        }
      }
    } else {
      return [];
    }
  }
  queryInAppNavigations(query, limit) {
    let result;
    if (this._include(AutocompleterResultTypes.IN_APP_NAVIGATION)) {
      const obj2 = { query, limit, fuzzy: true };
      const obj = AutocompleteUtilsDefault;
      result = obj.queryInAppNavigations(obj2);
    } else {
      result = [];
    }
    return result;
  }
}
Object.defineProperty(Autocompleter.prototype, "isSearching", {
  get: function isSearching() {
    return this._dispatchedSearchId !== this._searchId || null != this._pendingUserQuery;
  },
  set: undefined
});

export default Autocompleter;
