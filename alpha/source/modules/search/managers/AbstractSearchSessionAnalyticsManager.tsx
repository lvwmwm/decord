// Module ID: 13346
// Function ID: 13347
// Name: AbstractSearchSessionAnalyticsManager
// Dependencies: [1271, 13347, 13330, 13329, 13348, 2]

// Module 13346 (AbstractSearchSessionAnalyticsManager)
import isSupportedSearchContext from "isSupportedSearchContext" /* 13329 */;
import SearchUtils from "SearchUtils" /* 13330 */;
import SearchMessageResultsAnalyticsManagerDefault from "SearchMessageResultsAnalyticsManager" /* 13347 */;
import SmartSearchExperiments from "SmartSearchExperiments" /* 13348 */;
import size from "module_2" /* 2 */;

let set;

let tmp;
const v1 = tmp(1271);
let result = size.fileFinishedImporting("modules/search/managers/AbstractSearchSessionAnalyticsManager.tsx");
class AbstractSearchSessionAnalyticsManager {
  constructor() {
    const obj = Object.create(new.target.prototype);
    obj.sessions = new Map();
    new Map();
    obj.listeners = new Set();
    new Set();
    obj.messageResults = new SearchMessageResultsAnalyticsManagerDefault();
    obj.subscribe = function subscribe(arg0) {
      let closure_0;
      listeners = arg0;
      listeners = listeners.listeners;
      listeners.add(arg0);
      return () => {
        listeners = obj.listeners;
        listeners.delete(closure_0);
      };
    };
    new SearchMessageResultsAnalyticsManagerDefault();
    return obj;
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
    const self = this;
    const obj = SearchUtils;
    const searchContextId = obj.getSearchContextId(searchContext);
    const sessions = this.sessions;
    let value = sessions.get(searchContextId);
    if (value == null) {
      const obj2 = { sessionId: tmpResult.v4(), searchQueryId: null };
      value = obj2;
      tmpResult = v1;
    }
    const sessions2 = self.sessions;
    const obj3 = {};
    set = sessions2.set;
    const merged = Object.assign(value);
    const merged1 = Object.assign(arg1);
    const result = set(searchContextId, obj3);
    const listeners = self.listeners;
    const item = listeners.forEach((fn) => fn());
  }
  deleteSession(searchContext) {
    const sessions = this.sessions;
    const _delete = sessions.delete;
    const obj = SearchUtils;
    _delete(obj.getSearchContextId(searchContext));
    const listeners = this.listeners;
    const item = listeners.forEach((fn) => fn());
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
    const messageResults = this.messageResults;
    messageResults.resetQuery(searchContext);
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
      const NlpSearchGuildExperiment = tmp2(13348).NlpSearchGuildExperiment;
      const obj2 = { guildId: guildId.guildId, location: "guild_search_opened" };
      enabled = NlpSearchGuildExperiment.getConfig(obj2, { autoTrackExposure: false }).enabled;
    }
    if (enabled) {
      const NlpSearchUserExperiment = tmp2(13348).NlpSearchUserExperiment;
      const config = NlpSearchUserExperiment.getConfig({ location: "guild_search_opened" });
    }
    const messageResults = this.messageResults;
    messageResults.resetQuery(guildId);
    const items = [guildId, ...substr];
    this._initialize.apply(items);
    const setSession = this.setSession;
    const obj3 = { sessionId: tmp2Result2.v4(), searchQueryId: null };
    tmp2Result2 = v1;
    setSession(guildId, obj3);
  }
  terminate(guildId) {
    const messageResults = this.messageResults;
    messageResults.resetQuery(guildId);
    this._terminate(guildId);
    this.deleteSession(guildId);
  }
  transferSession(guildId, searchContext) {
    let tmp4Result;
    const self = this;
    const messageResults = this.messageResults;
    messageResults.resetQuery(guildId);
    this._transferSession(guildId, searchContext);
    let session = this.getSession(guildId);
    const sessions = this.sessions;
    set = sessions.set;
    const obj = SearchUtils;
    const searchContextId = obj.getSearchContextId(searchContext);
    if (session == null) {
      const obj2 = { sessionId: tmp4Result.v4(), searchQueryId: null };
      session = obj2;
      tmp4Result = v1;
    }
    const result = set(searchContextId, session);
    self.deleteSession(guildId);
  }
}
const prototype = AbstractSearchSessionAnalyticsManager.prototype;

export default AbstractSearchSessionAnalyticsManager;
