// Module ID: 13351
// Function ID: 13352
// Name: SmartSearchAnalyticsManager
// Dependencies: [13323, 1071, 558, 13330, 5621, 2]

// Module 13351 (SmartSearchAnalyticsManager)
import shallowEqualDefault from "shallowEqual" /* 558 */;
import Constants from "Constants" /* 1071 */;
import AppAnalyticsUtilsDefault from "AppAnalyticsUtils" /* 5621 */;
import SearchUtils from "SearchUtils" /* 13330 */;
import SuggestedSearchStore from "SuggestedSearchStore" /* 13323 */;
import size from "module_2" /* 2 */;

let set;

function getCitationCompositionProperties(citations) {
  set = new Set();
  const items = [];
  const items1 = [];
  const items2 = [];
  const iter = citations[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp2 = nextResult;
    let author = nextResult.message.author;
    let id;
    if (author != null) {
      id = author.id;
    }
    if (null != id) {
      let addResult = set.add(tmp4);
    }
    let arr = items.push(tmp2.sourceType);
    let arr2 = items1.push(tmp2.channelId);
    let arr3 = items2.push(tmp2.messageId);
    continue;
  }
  return { num_citation_authors: set.size, citation_source_types: items, citation_channel_ids: items1, citation_message_ids: items2 };
}
const AnalyticEvents = Constants.AnalyticEvents;
const re5 = /\s+/;
class SmartSearchAnalyticsManager {
  constructor() {
    const merged = Object.assign({ rowVisibilityState: null, pendingDwell: null, lastShownAnswerKey: null, lastShownSuggestionKey: null, parentSuggestedSearch: null });
    merged[0] = { isRowViewable: false, isTabActive: false, isNavigationFocused: false, isAppActive: true, currentAnswer: null };
    return merged;
  }
  setIsRowViewable(someResult, c2) {
    const obj = { isRowViewable: someResult };
    this.updateVisibility(obj, c2);
  }
  setIsTabActive(isFocused, c2) {
    const obj = { isTabActive: isFocused };
    this.updateVisibility(obj, c2);
  }
  setIsNavigationFocused(isNavigationFocused, c2) {
    const obj = { isNavigationFocused };
    this.updateVisibility(obj, c2);
  }
  setIsAppActive(stateFromStores, c2) {
    const obj = { isAppActive: stateFromStores };
    this.updateVisibility(obj, c2);
  }
  setAnswer(currentAnswer, c2) {
    const obj = { currentAnswer };
    this.updateVisibility(obj, c2);
  }
  resetSession(c2) {
    this.updateVisibility({ currentAnswer: null }, c2);
    this.pendingDwell = null;
    this.lastShownAnswerKey = null;
    this.lastShownSuggestionKey = null;
    this.parentSuggestedSearch = null;
  }
  updateVisibility(arg0, c2) {
    const self = this;
    const rowVisibilityState = this.rowVisibilityState;
    const obj = {};
    const merged = Object.assign(rowVisibilityState);
    const merged1 = Object.assign(arg0);
    if (!shallowEqualDefault(obj, rowVisibilityState)) {
      self.rowVisibilityState = obj;
      let tmp3 = obj.isRowViewable && obj.isTabActive && obj.isNavigationFocused && obj.isAppActive && null != obj.currentAnswer;
      if (null != self.pendingDwell) {
        if (!tmp3) {
          const _performance = performance;
          self.pendingDwell = null;
          const obj2 = { contextualProperties: self.pendingDwell.contextualProperties, dwellDurationMs: performance.now() - self.pendingDwell.startTime };
          const result = self.trackSmartSearchAnswerDwelled(obj2);
        } else {
          const currentAnswer = obj.currentAnswer;
          let requestKey;
          if (currentAnswer != null) {
            requestKey = currentAnswer.smartSearchQuery.requestKey;
          }
          const currentAnswer2 = rowVisibilityState.currentAnswer;
          let requestKey1;
          if (currentAnswer2 != null) {
            requestKey1 = currentAnswer2.smartSearchQuery.requestKey;
          }
        }
      }
      if (tmp3) {
        tmp3 = null != obj.currentAnswer;
      }
      if (tmp3) {
        tmp3 = null == self.pendingDwell;
      }
      if (tmp3) {
        const _performance2 = performance;
        self.pendingDwell = { startTime: performance.now(), contextualProperties: self.getContextualProperties(obj.currentAnswer.smartSearchQuery, c2) };
        const obj3 = { startTime: performance.now(), contextualProperties: self.getContextualProperties(obj.currentAnswer.smartSearchQuery, c2) };
        const result1 = self.trackSmartSearchAnswerShownDeduped(obj.currentAnswer, self.pendingDwell.contextualProperties);
      }
    }
  }
  getContextualProperties(smartSearchQuery, c2) {
    let obj2;
    const obj = { search_session_id: c2.getSessionId(smartSearchQuery.searchContext), search_query_id: c2.getQueryId(smartSearchQuery.searchContext), search_location: c2.getLocation(smartSearchQuery.searchContext), guild_id: smartSearchQuery.guildId, channel_id: obj2.getChannelIdFromSearchContext(smartSearchQuery.searchContext), filter_channel_ids: smartSearchQuery.channelIds, num_filter_channels: smartSearchQuery.channelIds.length, parent_suggested_search_id: this.getParentSuggestedSearchId(smartSearchQuery.queryText) };
    obj2 = SearchUtils;
    return obj;
  }
  getParentSuggestedSearchId(nonTokenQuery) {
    const parentSuggestedSearch = this.parentSuggestedSearch;
    let suggestedSearchText;
    if (parentSuggestedSearch != null) {
      suggestedSearchText = parentSuggestedSearch.suggestedSearchText;
    }
    let suggestionId = null;
    if (nonTokenQuery === suggestedSearchText) {
      suggestionId = this.parentSuggestedSearch.suggestionId;
    }
    return suggestionId;
  }
  trackSmartSearchAnswerReturned(arg0) {
    let answerText;
    let citations;
    let contextualProperties;
    let durationMs;
    let requestId;
    let responseStatus;
    let smartSearchQuery;
    let smartSearchStatus;
    let str2;
    ({ smartSearchQuery, answerText, citations } = arg0);
    const str = smartSearchQuery.queryText;
    ({ requestId, durationMs, responseStatus, smartSearchStatus, contextualProperties } = arg0);
    const trimmed = str.trim();
    const length = trimmed.length;
    const parts = trimmed.split(re5);
    const length2 = parts.filter(Boolean).length;
    const trimmed1 = answerText.trim();
    const length3 = trimmed1.length;
    const parts1 = trimmed1.split(re5);
    const length4 = parts1.filter(Boolean).length;
    const obj = { request_id: requestId, duration_ms: Math.round(durationMs), response_status: responseStatus, smart_search_status: smartSearchStatus, search_query_length: str2.trim().length, search_query_content_length: length, num_query_words: length2, answer_length: length3, num_answer_words: length4, num_citations_returned: citations.length };
    const trackWithMetadata = AppAnalyticsUtilsDefault.trackWithMetadata;
    const SMART_SEARCH_ANSWER_RETURNED = AnalyticEvents.SMART_SEARCH_ANSWER_RETURNED;
    AppAnalyticsUtilsDefault;
    const merged = Object.assign(contextualProperties);
    const merged1 = Object.assign(getCitationCompositionProperties(citations));
    str2 = smartSearchQuery.searchQueryString;
    trackWithMetadata(SMART_SEARCH_ANSWER_RETURNED, obj);
  }
  trackSuggestedSearchesReturned(suggestedSearches) {
    let contextualProperties;
    let durationMs;
    let requestId;
    let responseStatusCode;
    suggestedSearches = suggestedSearches.suggestedSearches;
    ({ requestId, durationMs, responseStatusCode, contextualProperties } = suggestedSearches);
    const obj = { request_id: requestId, duration_ms: Math.round(durationMs), response_status_code: responseStatusCode, suggested_search_ids: suggestedSearches.map((suggestionId) => suggestionId.suggestionId) };
    const trackWithMetadata = AppAnalyticsUtilsDefault.trackWithMetadata;
    const SUGGESTED_SEARCHES_RETURNED = AnalyticEvents.SUGGESTED_SEARCHES_RETURNED;
    AppAnalyticsUtilsDefault;
    const merged = Object.assign(contextualProperties);
    trackWithMetadata(SUGGESTED_SEARCHES_RETURNED, obj);
  }
  trackSmartSearchAnswerToggled(arg0, c2) {
    let isCollapsed;
    let smartSearchQuery;
    ({ smartSearchQuery, isCollapsed } = arg0);
    const obj = { is_collapsed: isCollapsed };
    const trackWithMetadata = AppAnalyticsUtilsDefault.trackWithMetadata;
    const SMART_SEARCH_ANSWER_TOGGLED = AnalyticEvents.SMART_SEARCH_ANSWER_TOGGLED;
    AppAnalyticsUtilsDefault;
    const merged = Object.assign(this.getContextualProperties(smartSearchQuery, c2));
    trackWithMetadata(SMART_SEARCH_ANSWER_TOGGLED, obj);
  }
  trackSmartSearchCitationOpened(citation, c2) {
    let index;
    let numCitationsPresented;
    let smartSearchQuery;
    citation = citation.citation;
    ({ smartSearchQuery, index, numCitationsPresented } = citation);
    const obj = { citation_index: index, num_citations_presented: numCitationsPresented };
    const trackWithMetadata = AppAnalyticsUtilsDefault.trackWithMetadata;
    const SMART_SEARCH_CITATION_OPENED = AnalyticEvents.SMART_SEARCH_CITATION_OPENED;
    AppAnalyticsUtilsDefault;
    const merged = Object.assign(this.getContextualProperties(smartSearchQuery, c2));
    ({ sourceId: obj.citation_source_id, sourceType: obj.citation_source_type, channelId: obj.citation_channel_id, messageId: obj.citation_message_id } = citation);
    trackWithMetadata(SMART_SEARCH_CITATION_OPENED, obj);
  }
  trackSuggestedSearchStarted(arg0, c2) {
    let index;
    let numSuggestedSearches;
    let requestId;
    let smartSearchQuery;
    let suggestedSearch;
    let suggestionSource;
    let tmp5;
    ({ smartSearchQuery, suggestedSearch } = arg0);
    ({ suggestionSource, index, numSuggestedSearches } = arg0);
    const stateForScope = SuggestedSearchStore.getStateForScope(smartSearchQuery);
    let num;
    if (stateForScope != null) {
      const suggestedSearches = stateForScope.suggestedSearches;
      num = suggestedSearches.findIndex((suggestionId) => suggestionId.suggestionId === suggestedSearch.suggestionId);
    }
    if (num == null) {
      num = -1;
    }
    const obj = { suggested_search_id: suggestedSearch.suggestionId, shown_index: index, suggestion_source: suggestionSource, num_suggested_searches: numSuggestedSearches, fetch_request_id: requestId, global_index: tmp5 };
    const trackWithMetadata = AppAnalyticsUtilsDefault.trackWithMetadata;
    const SUGGESTED_SEARCH_STARTED = AnalyticEvents.SUGGESTED_SEARCH_STARTED;
    AppAnalyticsUtilsDefault;
    const merged = Object.assign(this.getContextualProperties(smartSearchQuery, c2));
    requestId = undefined;
    if (stateForScope != null) {
      requestId = stateForScope.requestId;
    }
    tmp5 = null;
    if (num >= 0) {
      tmp5 = num;
    }
    trackWithMetadata(SUGGESTED_SEARCH_STARTED, obj);
    this.parentSuggestedSearch = suggestedSearch;
  }
  trackSuggestedSearchesShownDeduped(arg0, c2) {
    let smartSearchQuery;
    let suggestedSearches;
    let suggestionSource;
    const self = this;
    ({ smartSearchQuery, suggestedSearches, suggestionSource } = arg0);
    const combined = "" + suggestionSource + ":" + smartSearchQuery.requestKey;
    if (this.lastShownSuggestionKey !== combined) {
      self.lastShownSuggestionKey = combined;
      const obj = { suggested_search_ids: suggestedSearches.map((suggestionId) => suggestionId.suggestionId), suggestion_source: suggestionSource };
      const trackWithMetadata = AppAnalyticsUtilsDefault.trackWithMetadata;
      const SUGGESTED_SEARCHES_SHOWN = AnalyticEvents.SUGGESTED_SEARCHES_SHOWN;
      AppAnalyticsUtilsDefault;
      const merged = Object.assign(self.getContextualProperties(smartSearchQuery, c2));
      trackWithMetadata(SUGGESTED_SEARCHES_SHOWN, obj);
    }
  }
  trackSmartSearchAnswerShownDeduped(currentAnswer, contextualProperties) {
    let answerText;
    let presentedCitations;
    let smartSearchQuery;
    let str;
    ({ smartSearchQuery, answerText, presentedCitations } = currentAnswer);
    if (this.lastShownAnswerKey !== smartSearchQuery.requestKey) {
      tmp.lastShownAnswerKey = smartSearchQuery.requestKey;
      const trimmed = answerText.trim();
      const length = trimmed.length;
      const parts = trimmed.split(re5);
      const _Boolean = Boolean;
      const length2 = parts.filter(Boolean).length;
      const obj = { num_citations_presented: presentedCitations.length, answer_length: length, num_answer_words: length2, search_query_length: str.trim().length, has_keyword_results: tmp2 };
      const trackWithMetadata = AppAnalyticsUtilsDefault.trackWithMetadata;
      const SMART_SEARCH_ANSWER_SHOWN = AnalyticEvents.SMART_SEARCH_ANSWER_SHOWN;
      AppAnalyticsUtilsDefault;
      const merged = Object.assign(contextualProperties);
      const merged1 = Object.assign(getCitationCompositionProperties(presentedCitations));
      str = smartSearchQuery.searchQueryString;
      trackWithMetadata(SMART_SEARCH_ANSWER_SHOWN, obj);
    }
  }
  trackSmartSearchAnswerDwelled(arg0) {
    let contextualProperties;
    let dwellDurationMs;
    ({ contextualProperties, dwellDurationMs } = arg0);
    if (dwellDurationMs >= 500) {
      const obj = { dwell_duration_ms: Math.round(dwellDurationMs) };
      const trackWithMetadata = AppAnalyticsUtilsDefault.trackWithMetadata;
      const SMART_SEARCH_ANSWER_DWELLED = AnalyticEvents.SMART_SEARCH_ANSWER_DWELLED;
      AppAnalyticsUtilsDefault;
      const merged = Object.assign(contextualProperties);
      const _Math = Math;
      trackWithMetadata(SMART_SEARCH_ANSWER_DWELLED, obj);
    }
  }
  trackSmartSearchFeedbackGiven(arg0, SearchSessionAnalyticsManager) {
    let hasPositiveFeedback;
    let smartSearchQuery;
    ({ smartSearchQuery, hasPositiveFeedback } = arg0);
    const obj = { is_positive_feedback: hasPositiveFeedback };
    const trackWithMetadata = AppAnalyticsUtilsDefault.trackWithMetadata;
    const SMART_SEARCH_FEEDBACK_GIVEN = AnalyticEvents.SMART_SEARCH_FEEDBACK_GIVEN;
    AppAnalyticsUtilsDefault;
    const merged = Object.assign(this.getContextualProperties(smartSearchQuery, SearchSessionAnalyticsManager));
    trackWithMetadata(SMART_SEARCH_FEEDBACK_GIVEN, obj);
  }
}
const prototype = SmartSearchAnalyticsManager.prototype;
let merged = Object.assign({ rowVisibilityState: null, pendingDwell: null, lastShownAnswerKey: null, lastShownSuggestionKey: null, parentSuggestedSearch: null });
merged[0] = { isRowViewable: false, isTabActive: false, isNavigationFocused: false, isAppActive: true, currentAnswer: null };
let result = size.fileFinishedImporting("modules/intelligence_layer/search/SmartSearchAnalyticsManager.tsx");

export default merged;
