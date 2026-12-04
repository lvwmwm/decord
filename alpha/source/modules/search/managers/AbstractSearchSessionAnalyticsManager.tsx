// Module ID: 13133
// Function ID: 13134
// Name: AbstractSearchSessionAnalyticsManager
// Dependencies: [1271, 13117, 13116, 13134, 2]

// Module 13133 (AbstractSearchSessionAnalyticsManager)
import isSupportedSearchContext from "isSupportedSearchContext" /* 13116 */;
import SearchUtils from "SearchUtils" /* 13117 */;
import SmartSearchExperiments from "SmartSearchExperiments" /* 13134 */;
import size from "module_2" /* 2 */;

let set;

let tmp;
const v1 = tmp(1271);
let result = size.fileFinishedImporting("modules/search/managers/AbstractSearchSessionAnalyticsManager.tsx");
class AbstractSearchSessionAnalyticsManager {
  constructor() {
    const merged = Object.assign({ sessions: null });
    merged[0] = new Map();
    new Map();
    return merged;
  }
  getSession(searchContext) {
    const sessions = this.sessions;
    const get = sessions.get;
    const obj = SearchUtils;
    let value = get(obj.getSearchContextId(searchContext));
    if (value == null) {
      value = null;
    }
    return value;
  }
  setSession(searchContext, arg1) {
    let tmpResult;
    const obj = SearchUtils;
    const searchContextId = obj.getSearchContextId(searchContext);
    const sessions = this.sessions;
    let value = sessions.get(searchContextId);
    if (value == null) {
      const obj2 = { sessionId: tmpResult.v4(), searchQueryId: null };
      value = obj2;
      tmpResult = v1;
    }
    const sessions2 = this.sessions;
    const obj3 = {};
    set = sessions2.set;
    const merged = Object.assign(value);
    const merged1 = Object.assign(arg1);
    const result = set(searchContextId, obj3);
  }
  deleteSession(searchContext) {
    const sessions = this.sessions;
    const _delete = sessions.delete;
    const obj = SearchUtils;
    _delete(obj.getSearchContextId(searchContext));
  }
  getSessionId(arg0) {
    const session = this.getSession(arg0);
    let sessionId;
    if (session != null) {
      sessionId = session.sessionId;
    }
    if (sessionId == null) {
      sessionId = null;
    }
    return sessionId;
  }
  getQueryId(arg0) {
    const session = this.getSession(arg0);
    let searchQueryId;
    if (session != null) {
      searchQueryId = session.searchQueryId;
    }
    if (searchQueryId == null) {
      searchQueryId = null;
    }
    return searchQueryId;
  }
  refreshQueryId(searchContext) {
    let obj2;
    const setSession = this.setSession;
    const obj = { searchQueryId: obj2.v4() };
    obj2 = v1;
    setSession(searchContext, obj);
  }
  initialize(guildId) {
    let tmp2Result2;
    const substr = [...arguments].slice();
    const obj = isSupportedSearchContext;
    let enabled = obj.isSupportedSearchContext(guildId);
    if (enabled) {
      const tmp2Result = SmartSearchExperiments;
      enabled = tmp2Result.guildIsDiscoverable(guildId.guildId);
    }
    if (enabled) {
      const NlpSearchGuildExperiment = tmp2(13134).NlpSearchGuildExperiment;
      const obj2 = { guildId: guildId.guildId, location: "guild_search_opened" };
      enabled = NlpSearchGuildExperiment.getConfig(obj2, { autoTrackExposure: false }).enabled;
    }
    if (enabled) {
      const NlpSearchUserExperiment = tmp2(13134).NlpSearchUserExperiment;
      const config = NlpSearchUserExperiment.getConfig({ location: "guild_search_opened" });
    }
    const items = [guildId, ...substr];
    this._initialize.apply(items);
    const setSession = this.setSession;
    const obj3 = { sessionId: tmp2Result2.v4(), searchQueryId: null };
    tmp2Result2 = v1;
    setSession(guildId, obj3);
  }
  terminate(searchContext) {
    this._terminate(searchContext);
    this.deleteSession(searchContext);
  }
  transferSession(searchContext, searchContext2) {
    let tmp3Result;
    const self = this;
    this._transferSession(searchContext, searchContext);
    let session = this.getSession(searchContext);
    const sessions = this.sessions;
    set = sessions.set;
    const obj = SearchUtils;
    const searchContextId = obj.getSearchContextId(searchContext);
    if (session == null) {
      const obj2 = { sessionId: tmp3Result.v4(), searchQueryId: null };
      session = obj2;
      tmp3Result = v1;
    }
    const result = set(searchContextId, session);
    self.deleteSession(searchContext);
  }
}
const prototype = AbstractSearchSessionAnalyticsManager.prototype;

export default AbstractSearchSessionAnalyticsManager;
