// Module ID: 13347
// Function ID: 13348
// Name: SearchMessageResultsAnalyticsManager
// Dependencies: [1071, 13330, 5621, 2]

// Module 13347 (SearchMessageResultsAnalyticsManager)
import Constants from "Constants" /* 1071 */;
import AppAnalyticsUtilsDefault from "AppAnalyticsUtils" /* 5621 */;
import SearchUtils from "SearchUtils" /* 13330 */;
import size from "module_2" /* 2 */;

const AnalyticEvents = Constants.AnalyticEvents;
let result = size.fileFinishedImporting("modules/search/managers/SearchMessageResultsAnalyticsManager.tsx");
class SearchMessageResultsAnalyticsManager {
  constructor() {
    const merged = Object.assign({ states: null });
    merged[0] = new Map();
    new Map();
    return merged;
  }
  getState(searchContext) {
    const obj = SearchUtils;
    const searchContextId = obj.getSearchContextId(searchContext);
    const states = this.states;
    let value = states.get(searchContextId);
    if (null == value) {
      const obj2 = { isSurfaceActive: false, isVisible: false, hasValidResults: false, properties: null, dwell: null, didReachCap: false };
      const states2 = this.states;
      const result = states2.set(searchContextId, obj2);
      value = obj2;
    }
    return value;
  }
  setSurfaceActive(arg0, stateFromStores) {
    const obj = { isSurfaceActive: stateFromStores };
    this.update(arg0, obj);
  }
  setResults(searchContext, arg1) {
    this.update(searchContext, arg1);
  }
  hide(searchContext) {
    const self = this;
    const states = this.states;
    const has = states.has;
    const obj = SearchUtils;
    if (has(obj.getSearchContextId(searchContext))) {
      self.update(searchContext, { isVisible: false });
    }
  }
  resetQuery(guildId) {
    const self = this;
    const states = this.states;
    const get = states.get;
    const obj = SearchUtils;
    const value = get(obj.getSearchContextId(guildId));
    if (null != value) {
      self.finishDwell(value);
      value.properties = null;
      value.isVisible = false;
      value.hasValidResults = false;
      value.didReachCap = false;
    }
  }
  dispose(searchContext) {
    this.resetQuery(searchContext);
    const states = this.states;
    const _delete = states.delete;
    const obj = SearchUtils;
    _delete(obj.getSearchContextId(searchContext));
  }
  update(arg0, properties) {
    const self = this;
    const state = this.getState(arg0);
    let tmp2 = state.isSurfaceActive && state.isVisible && null != state.properties;
    properties = state.properties;
    let search_query_id;
    if (properties != null) {
      search_query_id = properties.search_query_id;
    }
    const tmp5 = undefined === properties.properties ? state.properties : properties.properties;
    let search_query_id1;
    if (tmp5 != null) {
      search_query_id1 = tmp5.search_query_id;
    }
    if (search_query_id !== search_query_id1) {
      self.finishDwell(state);
      state.didReachCap = false;
    }
    const merged = Object.assign(state, properties);
    const properties2 = state.properties;
    let tmp11 = !tmp10;
    if (state.isSurfaceActive && state.isVisible && null != properties2) {
      if (tmp2) {
        tmp2 = !tmp7;
      }
      tmp11 = tmp2;
    }
    if (!tmp11) {
      const obj = AppAnalyticsUtilsDefault;
      obj.trackWithMetadata(AnalyticEvents.SEARCH_MESSAGE_RESULTS_SHOWN, properties2);
    }
    if (state.isSurfaceActive && state.isVisible && null != properties2) {
      if (state.hasValidResults) {
        if (null != state.dwell) {
          state.dwell.properties = properties2;
        } else if (!state.didReachCap) {
          const obj2 = {
            startedAt: performance.now(),
            properties: properties2,
            timeout: setTimeout(() => {
                    if (state.dwell === obj2) {
                      state.didReachCap = true;
                      self.finishDwell(state, 10000);
                    }
                  }, 10000)
          };
          const _performance = performance;
          const _setTimeout = setTimeout;
          state.dwell = obj2;
        }
      }
    }
    self.finishDwell(state);
    state.didReachCap = false;
  }
  finishDwell(state, arg1) {
    const dwell = state.dwell;
    if (null != dwell) {
      let bound = arg1;
      const _clearTimeout = clearTimeout;
      clearTimeout(dwell.timeout);
      state.dwell = null;
      if (arg1 == null) {
        const _Math = Math;
        const _performance = performance;
        bound = Math.min(performance.now() - dwell.startedAt, 10000);
      }
      if (bound >= 500) {
        const obj = { dwell_duration_ms: Math.round(bound) };
        const trackWithMetadata = AppAnalyticsUtilsDefault.trackWithMetadata;
        const SEARCH_MESSAGE_RESULTS_DWELLED = AnalyticEvents.SEARCH_MESSAGE_RESULTS_DWELLED;
        AppAnalyticsUtilsDefault;
        const merged = Object.assign(dwell.properties);
        const _Math2 = Math;
        trackWithMetadata(SEARCH_MESSAGE_RESULTS_DWELLED, obj);
      }
    }
  }
}
const prototype = SearchMessageResultsAnalyticsManager.prototype;

export default SearchMessageResultsAnalyticsManager;
