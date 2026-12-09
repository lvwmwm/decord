// Module ID: 13250
// Function ID: 13251
// Name: SmartSearchUtils
// Dependencies: [13251, 13249, 1071, 9059, 13253, 13254, 13255, 13252, 2]
// Exports: getChannelFilterKey, getChannelIdsForFilterKey, getSmartSearchCitationsCount, getSmartSearchQuery, getSmartSearchStatus, isSmartSearchEmptyOrErrored, parseConversationId

// Module 13250 (SmartSearchUtils)
import Constants from "Constants" /* 1071 */;
import SearchConstants from "SearchConstants" /* 9059 */;
import SmartSearchTypes from "SmartSearchTypes" /* 13252 */;
import QueryTokenizer from "QueryTokenizer" /* 13253 */;
import isSupportedSearchContext from "isSupportedSearchContext" /* 13254 */;
import SearchUtils from "SearchUtils" /* 13255 */;
import SmartSearchResultsStore from "SmartSearchResultsStore" /* 13251 */;
import SmartSearchConstants from "SmartSearchConstants" /* 13249 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
function isUnsupportedFilterToken(type) {
  const tmp = type.type !== QueryTokenizer.NON_TOKEN_TYPE && !set.has(type.type);
  return tmp;
}
({ MAX_PRESENTED_CITATIONS: c3, SUGGESTED_SEARCH_CHANNEL_KEY_DELIMITER: closure_4 } = SmartSearchConstants);
const SearchTokenTypes = Constants.SearchTokenTypes;
const SearchTabs = SearchConstants.SearchTabs;
let items = [, ];
({ FILTER_IN: arr[0], ANSWER_IN: arr[1] } = SearchTokenTypes);
const set = new Set(items);
const result = size.fileFinishedImporting("modules/intelligence_layer/search/SmartSearchUtils.tsx");

export function getSmartSearchQuery(searchContext, c1) {
  let channel_id;
  const obj = isSupportedSearchContext;
  if (obj.isSupportedSearchContext(searchContext)) {
    const tmpResult = SearchUtils;
    const guildIdFromSearchContext = tmpResult.getGuildIdFromSearchContext(searchContext);
    if (null == guildIdFromSearchContext) {
      return null;
    } else {
      const tmpResult5 = SearchUtils;
      const searchTabFetchId = tmpResult5.getSearchTabFetchId(searchContext, SearchTabs.MESSAGES, c1);
      const tmpResult6 = SearchUtils;
      const tokenizeQueryResult = tmpResult6.tokenizeQuery(c1);
      const tmpResult7 = SearchUtils;
      const searchQueryFromTokens = tmpResult7.getSearchQueryFromTokens(tokenizeQueryResult);
      const tmpResult8 = SearchUtils;
      const nonTokenQuery = tmpResult8.getNonTokenQuery(tokenizeQueryResult);
      let tmp6 = null;
      if (!tokenizeQueryResult.some(isUnsupportedFilterToken)) {
        const obj2 = { queryText: nonTokenQuery, requestKey: searchTabFetchId, guildId: guildIdFromSearchContext, channelIds: channel_id, searchContext, searchQueryString: c1 };
        channel_id = searchQueryFromTokens.channel_id;
        if (channel_id == null) {
          channel_id = [];
        }
        tmp6 = obj2;
      }
      return tmp6;
    }
  } else {
    return null;
  }
}
export function getChannelFilterKey(channelIds) {
  const items = [...channelIds];
  const sorted = items.sort();
  return sorted.join(React3);
}
export function getChannelIdsForFilterKey(item) {
  return item.split(React3);
}
export function parseConversationId(sourceId) {
  const obj = /\/(\d+)$/;
  const match = obj.exec(sourceId);
  let tmp2;
  if (match != null) {
    tmp2 = match[1];
  }
  if (tmp2 == null) {
    tmp2 = sourceId;
  }
  return tmp2;
}
export function getSmartSearchStatus(smartSearchQuery, SmartSearchResultsStore) {
  let obj = SmartSearchResultsStore;
  if (SmartSearchResultsStore === undefined) {
    obj = SmartSearchResultsStore;
  }
  let NOT_QUALIFIED = obj.getStatus(smartSearchQuery.guildId, smartSearchQuery.requestKey);
  if (NOT_QUALIFIED == null) {
    NOT_QUALIFIED = SmartSearchTypes.SmartSearchStatus.NOT_QUALIFIED;
  }
  return NOT_QUALIFIED;
}
export function isSmartSearchEmptyOrErrored(smartSearchStatus) {
  const tmp3 = smartSearchStatus === SmartSearchTypes.SmartSearchStatus.EMPTY || smartSearchStatus === SmartSearchTypes.SmartSearchStatus.ERROR;
  return tmp3;
}
export function getSmartSearchCitationsCount(searchContext, searchResultsQuery, arg2) {
  let tmp = arg3;
  if (arg3 === undefined) {
    tmp = SmartSearchResultsStore;
  }
  const obj = SearchUtils;
  const guildIdFromSearchContext = obj.getGuildIdFromSearchContext(searchContext);
  if (null == guildIdFromSearchContext) {
    return 0;
  } else {
    const getAnswer = tmp.getAnswer;
    const tmp2Result = SearchUtils;
    const answer = getAnswer(guildIdFromSearchContext, tmp2Result.getSearchTabFetchId(searchContext, SearchTabs.MESSAGES, searchResultsQuery));
    let num;
    if (answer != null) {
      num = answer.citations.length;
    }
    if (num == null) {
      num = 0;
    }
    let bound = num;
    if (arg2) {
      const _Math = Math;
      bound = Math.min(num, _false);
    }
    return bound;
  }
}
