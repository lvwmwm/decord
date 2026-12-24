// Module ID: 18556
// Function ID: 18557
// Name: useTrackCollectiblesSearchQuery
// Dependencies: [19, 1073, 1071, 18551, 1259, 8942, 18550, 2]
// Exports: default, useClearPendingSearchQueryOnUnmount

// Module 18556 (useTrackCollectiblesSearchQuery)
import Constants from "Constants" /* 1071 */;
import CollectiblesShopConstants from "CollectiblesShopConstants" /* 1073 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import useFilterState2 from "useFilterState" /* 18550 */;
import usePageState3 from "usePageState" /* 18551 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

function clearPendingSearchQuery() {
  if (closure_7 != null) {
    tmp();
  }
  closure_7 = null;
}
function trackIfResultsLoaded() {
  let code;
  let latestRequestId;
  let query;
  let searchErrorReason;
  let searchQueryId;
  let sessionId;
  let submittedAt;
  let type;
  if (null != obj) {
    const usePageState = usePageState3.usePageState;
    const state = usePageState.getState();
    ({ latestRequestId, searchErrorReason } = state);
    if (latestRequestId > obj.latestRequestIdAtSubmit) {
      if (state.resultsRequestId === latestRequestId) {
        obj = null;
        ({ query, searchQueryId, sessionId, submittedAt } = obj);
        if (closure_7 != null) {
          closure_7();
        }
        closure_7 = null;
        if (tmp8 === query) {
          obj = { collectibles_shop_session_id: sessionId, search_query_id: searchQueryId, results_count: tmp9, latency_ms: Math.round(performance.now() - submittedAt), error_type: type, error_code: code };
          const _Math = Math;
          const _performance = performance;
          const track = AnalyticsUtilsDefault.track;
          const COLLECTIBLES_SHOP_SEARCH_RESULTS_LOADED = AnalyticEvents.COLLECTIBLES_SHOP_SEARCH_RESULTS_LOADED;
          AnalyticsUtilsDefault;
          type = undefined;
          if (searchErrorReason != null) {
            type = searchErrorReason.type;
          }
          if (type == null) {
            type = null;
          }
          code = undefined;
          if (searchErrorReason != null) {
            code = searchErrorReason.code;
          }
          if (code == null) {
            code = null;
          }
          track(COLLECTIBLES_SHOP_SEARCH_RESULTS_LOADED, obj);
        }
      }
    }
  }
}
let closure_4 = CollectiblesShopConstants.SHOP_SEARCH_QUERY_MAX_LENGTH;
const AnalyticEvents = Constants.AnalyticEvents;
let obj = null;
let closure_7 = null;
const result = size.fileFinishedImporting("modules/collectibles/hooks/useTrackCollectiblesSearchQuery.tsx");

export default function useTrackCollectiblesSearchQuery() {
  let sessionId;
  obj = sessionId(8942);
  const collectiblesAnalyticsContext = obj.useCollectiblesAnalyticsContext();
  sessionId = undefined;
  if (collectiblesAnalyticsContext != null) {
    sessionId = collectiblesAnalyticsContext.sessionId;
  }
  const items = [sessionId];
  return react.useCallback((query, input_method, searchQueryId, arg3, text) => {
    let position;
    let usePageState;
    let tmp = arg3;
    const trimmed = query.trim();
    const substr = trimmed.slice(0, closure_4);
    const tmp2 = closure_4;
    if (arg3) {
      const useFilterState = useFilterState2.useFilterState;
      const str = useFilterState.getState().searchQuery;
      const trimmed1 = str.trim();
      tmp = substr === trimmed1.slice(0, tmp2);
    }
    const tmp6 = "" === substr || tmp;
    if (!tmp6) {
      ({ query, searchQueryId, sessionId, submittedAt: performance.now(), latestRequestIdAtSubmit: usePageState.getState().latestRequestId });
      const _performance = performance;
      usePageState = usePageState3.usePageState;
      const tmp10 = require;
      const tmp8 = sessionId;
      if (closure_7 == null) {
        const usePageState2 = tmp10(18551).usePageState;
        closure_7 = usePageState2.subscribe(trackIfResultsLoaded);
      }
      const obj2 = { collectibles_shop_session_id: tmp8, search_query_id: searchQueryId, input_method, suggestion_text: text, suggestion_position: position };
      text = undefined;
      const track = AnalyticsUtilsDefault.track;
      const COLLECTIBLES_SHOP_SEARCH_QUERY_SUBMITTED = AnalyticEvents.COLLECTIBLES_SHOP_SEARCH_QUERY_SUBMITTED;
      AnalyticsUtilsDefault;
      if (text != null) {
        text = text.text;
      }
      position = undefined;
      if (text != null) {
        position = text.position;
      }
      track(COLLECTIBLES_SHOP_SEARCH_QUERY_SUBMITTED, obj2);
    }
  }, items);
};
export { clearPendingSearchQuery };
export function useClearPendingSearchQueryOnUnmount() {
  const effect = react.useEffect(() => clearPendingSearchQuery, []);
}
