// Module ID: 19664
// Function ID: 19665
// Name: useSearchMessageResultsAnalytics
// Dependencies: [19, 13330, 13351, 2]
// Exports: default

// Module 19664 (useSearchMessageResultsAnalytics)
import SearchUtils from "SearchUtils" /* 13330 */;
import SmartSearchAnalyticsManagerDefault from "SmartSearchAnalyticsManager" /* 13351 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/search/managers/useSearchMessageResultsAnalytics.tsx");

export default function useSearchMessageResultsAnalytics(searchContext) {
  searchContext = searchContext.searchContext;
  const session = searchContext.session;
  const renderedQueryId = searchContext.renderedQueryId;
  const queryString = searchContext.queryString;
  const isVisible = searchContext.isVisible;
  const hasValidResults = searchContext.hasValidResults;
  const hasKeywordResults = searchContext.hasKeywordResults;
  const smartSearchStatus = searchContext.smartSearchStatus;
  const syncExternalStore = queryString.useSyncExternalStore(session.subscribe, () => {
    let queryId = null;
    if (null != searchContext) {
      queryId = session.getQueryId(tmp);
    }
    return queryId;
  });
  let items = [session, searchContext, syncExternalStore, renderedQueryId, queryString, isVisible, hasValidResults, smartSearchStatus, hasKeywordResults];
  const layoutEffect = queryString.useLayoutEffect(() => {
    let _location;
    let getParentSuggestedSearchId;
    let obj6;
    let obj7;
    let obj8;
    let tmp13;
    if (null != searchContext) {
      let items;
      if (null == queryString) {
        items = [];
      } else {
        const obj = SearchUtils;
        items = obj.tokenizeQuery(tmp27);
      }
      const obj2 = SearchUtils;
      let channel_id = obj2.getSearchQueryFromTokens(items).channel_id;
      if (channel_id == null) {
        channel_id = [];
      }
      let tmp7 = isVisible;
      const setResults = session.messageResults.setResults;
      if (isVisible) {
        tmp7 = null === renderedQueryId || tmp8 === syncExternalStore;
        const tmp9 = null === renderedQueryId || tmp8 === syncExternalStore;
      }
      const obj4 = { isVisible: tmp7, hasValidResults, properties: tmp13 };
      tmp13 = null;
      if (null != syncExternalStore) {
        const obj5 = { search_query_id: tmp12, search_session_id: session.getSessionId(searchContext), search_type: searchContext.type, search_location: _location, guild_id: obj6.getGuildIdFromSearchContext(searchContext), channel_id: obj7.getChannelIdFromSearchContext(searchContext), filter_channel_ids: channel_id, num_filter_channels: channel_id.length, parent_suggested_search_id: getParentSuggestedSearchId(obj8.getNonTokenQuery(items)), smart_search_status: smartSearchStatus, has_keyword_results: hasKeywordResults };
        _location = obj3.getLocation(tmp);
        if (_location == null) {
          _location = null;
        }
        obj6 = SearchUtils;
        obj7 = SearchUtils;
        getParentSuggestedSearchId = SmartSearchAnalyticsManagerDefault.getParentSuggestedSearchId;
        SmartSearchAnalyticsManagerDefault;
        tmp13 = obj5;
        obj8 = SearchUtils;
      }
      setResults(searchContext, obj4);
    }
  }, items);
  const items1 = [session, searchContext];
  const layoutEffect1 = queryString.useLayoutEffect(() => {
    let messageResults;
    return null != searchContext ? (() => messageResults.messageResults.hide(searchContext)) : undefined;
  }, items1);
};
