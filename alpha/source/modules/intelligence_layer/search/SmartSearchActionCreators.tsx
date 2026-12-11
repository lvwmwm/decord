// Module ID: 13351
// Function ID: 13352
// Name: SmartSearchActionCreators
// Dependencies: [5, 5184, 13311, 13308, 13309, 1071, 13310, 13332, 13352, 13312, 13335, 572, 1287, 6170, 2]
// Exports: fetchAnswer, setResultFeedback

// Module 13351 (SmartSearchActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1071 */;
import SmartSearchConstants from "SmartSearchConstants" /* 13309 */;
import SmartSearchResultsStoreDefault from "SmartSearchResultsStore" /* 13311 */;
import SmartSearchAnalyticsManagerDefault from "SmartSearchAnalyticsManager" /* 13335 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import RelationshipStore from "RelationshipStore" /* 5184 */;
import SuggestedSearchStore from "SuggestedSearchStore" /* 13308 */;
import size from "module_2" /* 2 */;

let c5, c6;

let obj = function _fetchAnswer() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let c0;
    let c1;
    let c2;
    let message_citations;
    let obj10;
    let str;
    function hydrateAndFilterCitations(message_citations) {
      let blockedOrIgnoredForMessage;
      const mapped = message_citations.map((sourceId) => {
        let obj2;
        obj = { sourceId: sourceId.source_id, sourceType: sourceId.source_type, guildId: sourceId.guild_id, channelId: sourceId.channel_id, messageId: sourceId.message_id, message: obj2.createMessageRecord(sourceId.message) };
        obj2 = closure_1_0(closure_1_2[13]);
        return obj;
      });
      return mapped.filter((message) => !blockedOrIgnoredForMessage.isBlockedOrIgnoredForMessage(message.message));
    }
    function resolveSearchStatus(search_status, length) {
      if ("not_qualified" === search_status) {
        return closure_1_0(closure_1_2[9]).SmartSearchStatus.NOT_QUALIFIED;
      } else if ("no_results" === search_status) {
        return closure_1_0(closure_1_2[9]).SmartSearchStatus.EMPTY;
      } else if ("success" === search_status) {
        let EMPTY;
        if (length > 0) {
          EMPTY = closure_1_0(closure_1_2[9]).SmartSearchStatus.LOADED;
        } else {
          EMPTY = closure_1_0(closure_1_2[9]).SmartSearchStatus.EMPTY;
        }
        return EMPTY;
      } else {
        return closure_1_0(closure_1_2[9]).SmartSearchStatus.ERROR;
      }
    }
    let closure_0 = arg0;
    if (c6 === 2) {
      c6 = 3;
      const str2 = "Generator functions may not be called on executing generators";
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c4;
      let smartSearchQuery;
      try {
        let queryText;
        let guildId;
        let channelIds;
        let requestKey;
        let closure_9;
        let contextualProperties;
        let closure_11;
        let citations;
        let smartSearchStatus;
        let status;
        let ERROR;
        let status3;
        c6 = 2;
        const tmp4 = c5;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let closure_2 = tmp;
            let closure_1 = tmp4;
            c0 = undefined;
            c1 = undefined;
            c2 = undefined;
            ({ searchContext: c0, searchQueryString: c1, SearchSessionAnalyticsManager: c2 } = closure_0);
            smartSearchQuery = undefined;
            queryText = undefined;
            guildId = undefined;
            channelIds = undefined;
            requestKey = undefined;
            let status2;
            closure_9 = undefined;
            contextualProperties = undefined;
            closure_11 = undefined;
            citations = undefined;
            smartSearchStatus = undefined;
            status = undefined;
            ERROR = undefined;
            status3 = undefined;
            c5 = 1;
            c6 = 1;
            return { value: "format", done: null };
          }
        } else {
          if (1 === tmp4) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              const obj8 = { value, done: true };
              return obj8;
            } else {
              const obj17 = closure_130_0(closure_130_2[6]);
              smartSearchQuery = obj17.getSmartSearchQuery(c0, c1);
              if (null != smartSearchQuery) {
                const obj18 = closure_130_0(closure_130_2[7]);
                if (obj18.isNlpSearchEnabled(smartSearchQuery.guildId, "fetch_answer")) {
                  queryText = smartSearchQuery.queryText;
                  guildId = smartSearchQuery.guildId;
                  channelIds = smartSearchQuery.channelIds;
                  requestKey = smartSearchQuery.requestKey;
                  if (0 !== queryText.length) {
                    if (!closure_130_6.hasSuggestions(smartSearchQuery)) {
                      const obj5 = closure_130_0(closure_130_2[8]);
                      const initialSuggestedSearches = obj5.fetchInitialSuggestedSearches(smartSearchQuery, c2);
                    }
                    status2 = closure_130_5.getStatus(guildId, requestKey);
                    const _performance2 = performance;
                    closure_9 = performance.now();
                    const obj6 = closure_130_1(closure_130_2[10]);
                    contextualProperties = obj6.getContextualProperties(smartSearchQuery, c2);
                    const obj9 = { type: "SMART_SEARCH_FETCH_START", smartSearchQuery };
                    const obj7 = closure_130_1(closure_130_2[11]);
                    obj7.dispatch(obj9);
                    c4 = 1;
                    const HTTP = closure_130_0(closure_130_2[12]).HTTP;
                    const request = { url: closure_130_8.SMART_SEARCH(guildId), body: obj10, oldFormErrors: true, rejectWithError: true, failImmediatelyWhenRateLimited: true, timeout: closure_130_7 };
                    const post = HTTP.post;
                    obj10 = { query_text: queryText, channel_ids: channelIds };
                    c5 = 3;
                    c6 = 1;
                    const obj11 = { value: post(request), done: false };
                    return obj11;
                  }
                }
              }
            }
          } else if (2 === tmp4) {
            c4 = 0;
            status = undefined;
            if (smartSearchQuery != null) {
              status = smartSearchQuery.status;
            }
            if (404 === status) {
              ERROR = closure_130_0(closure_130_2[9]).SmartSearchStatus.EMPTY;
            } else {
              ERROR = closure_130_0(closure_130_2[9]).SmartSearchStatus.ERROR;
            }
            status3 = closure_130_5.getStatus(guildId, requestKey);
            const tmp23 = status3 !== closure_130_0(closure_130_2[9]).SmartSearchStatus.LOADED && status3 !== closure_130_0(closure_130_2[9]).SmartSearchStatus.EMPTY && status3 !== closure_130_0(closure_130_2[9]).SmartSearchStatus.NOT_QUALIFIED;
            if (tmp23) {
              let obj2 = closure_130_1(closure_130_2[11]);
              const obj12 = { type: "SMART_SEARCH_FETCH_FAILURE", smartSearchQuery, status: ERROR };
              obj2.dispatch(obj12);
            }
            const obj13 = { smartSearchQuery, requestId: null, durationMs: performance.now() - closure_9, responseStatus: str, smartSearchStatus: ERROR, answerText: "", citations: [], contextualProperties };
            const _performance = performance;
            const trackSmartSearchAnswerReturned = closure_130_1(closure_130_2[10]).trackSmartSearchAnswerReturned;
            str = "error";
            if (404 === status) {
              str = "no_results";
            }
            const result = trackSmartSearchAnswerReturned(obj13);
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c6 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            closure_11 = value;
            citations = hydrateAndFilterCitations(closure_11.body.message_citations);
            smartSearchStatus = resolveSearchStatus(closure_11.body.search_status, citations.length);
            const obj14 = { type: "SMART_SEARCH_FETCH_SUCCESS", smartSearchQuery, smartSearchStatus, answerText: closure_11.body.answer_text, citations, messages: message_citations.map((message) => message.message) };
            message_citations = closure_11.body.message_citations;
            const dispatch = closure_130_1(closure_130_2[11]).dispatch;
            const tmp111 = closure_130_1(closure_130_2[11]);
            dispatch(obj14);
            const obj15 = { smartSearchQuery, requestId: closure_11.body.request_id, durationMs: performance.now() - closure_9, responseStatus: closure_11.body.search_status, smartSearchStatus, answerText: closure_11.body.answer_text, citations, contextualProperties };
            const _performance3 = performance;
            const trackSmartSearchAnswerReturned2 = closure_130_1(closure_130_2[10]).trackSmartSearchAnswerReturned;
            const result1 = trackSmartSearchAnswerReturned2(obj15);
            c4 = 0;
          }
          c6 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp96) {
        smartSearchQuery = tmp96;
        if (0 === c4) {
          c6 = 3;
          throw tmp96;
        } else {
          c5 = 2;
        }
      }
    }
  });
  return obj(...arguments);
};
SmartSearchResultsStoreDefault;
let closure_7 = SmartSearchConstants.SMART_SEARCH_REQUEST_TIMEOUT_MS;
const Endpoints = Constants.Endpoints;
let result = size.fileFinishedImporting("modules/intelligence_layer/search/SmartSearchActionCreators.tsx");

export function fetchAnswer() {
  return obj(...arguments);
}
export function setResultFeedback(SearchSessionAnalyticsManager) {
  let hasPositiveFeedback;
  let smartSearchQuery;
  ({ smartSearchQuery, hasPositiveFeedback } = SearchSessionAnalyticsManager);
  SearchSessionAnalyticsManager = SearchSessionAnalyticsManager.SearchSessionAnalyticsManager;
  obj = DispatcherDefault;
  obj.dispatch({ type: "SMART_SEARCH_SET_RESULT_FEEDBACK", smartSearchQuery, hasPositiveFeedback });
  const obj2 = SmartSearchAnalyticsManagerDefault;
  const result = obj2.trackSmartSearchFeedbackGiven({ smartSearchQuery, hasPositiveFeedback }, SearchSessionAnalyticsManager);
}
