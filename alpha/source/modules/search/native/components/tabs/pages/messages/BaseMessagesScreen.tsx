// Module ID: 19663
// Function ID: 19664
// Name: BaseMessagesScreen
// Dependencies: [19, 8309, 13337, 9111, 9110, 21, 13344, 504, 13330, 19652, 13327, 19664, 13345, 19665, 13322, 19666, 19667, 19650, 19594, 2]
// Exports: default, trackMessageItemPress

// Module 19663 (BaseMessagesScreen)
import Fragment from "Fragment" /* 21 */;
import TrackingConstants from "TrackingConstants" /* 9110 */;
import SearchConstants from "SearchConstants" /* 9111 */;
import SearchPlatformUtilsDefault from "SearchPlatformUtils" /* 13322 */;
import SearchUtils from "SearchUtils" /* 13330 */;
import TrackingDefault from "Tracking" /* 13344 */;
import SearchHistoricalIndexingHeaderDefault from "SearchHistoricalIndexingHeader" /* 19666 */;
import react from "react" /* 19 */;
import SearchMessageStore from "SearchMessageStore" /* 8309 */;
import SearchQueryStore from "SearchQueryStore" /* 13337 */;
import size from "module_2" /* 2 */;

const SearchTabs = SearchConstants.SearchTabs;
const constants = TrackingConstants.SearchResultContentEntityTypes;
const jsx = Fragment.jsx;
let result = size.fileFinishedImporting("modules/search/native/components/tabs/pages/messages/BaseMessagesScreen.tsx");

export default function BaseMessagesScreen(tab) {
  let ItemSeparatorComponent;
  let contentContainerStyle;
  let data;
  let isErrorFullscreen;
  let isErrorToast;
  let isFirstPageLoading;
  let isHistoricalIndexing;
  let isIndexing;
  let isNextPageLoading;
  let keywordResultCount;
  let numColumns;
  let searchContext;
  let searchResultsQuery;
  let smartSearchStatus;
  let tmp15;
  let tmp24;
  ({ data, searchContext } = tab);
  tab = tab.tab;
  const isFocused = tab.isFocused;
  ({ isFirstPageLoading, keywordResultCount, smartSearchStatus } = tab);
  ({ isNextPageLoading, contentContainerStyle, ItemSeparatorComponent, numColumns } = tab);
  if (smartSearchStatus === undefined) {
    smartSearchStatus = null;
  }
  isNextPageLoading = undefined;
  let length;
  isHistoricalIndexing = undefined;
  let documentsIndexed;
  let hasError;
  isErrorToast = undefined;
  let showErrorToast;
  let searchFetchPendingManager;
  let tmp = isFirstPageLoading;
  const viewabilityConfigCallbackPairs = tab.viewabilityConfigCallbackPairs;
  if (!isFirstPageLoading) {
    tmp = isNextPageLoading;
  }
  isNextPageLoading = tmp;
  length = keywordResultCount;
  if (keywordResultCount == null) {
    length = data.length;
  }
  let obj = searchContext(isFocused[7]);
  const items = [isHistoricalIndexing, length];
  const stateFromStoresObject = obj.useStateFromStoresObject(items, () => {
    const searchResultsQuery = SearchQueryStore.getSearchResultsQuery(searchContext);
    const obj = SearchUtils;
    const searchTabFetchId = obj.getSearchTabFetchId(searchContext, tab, searchResultsQuery);
    const obj2 = { searchResultsQuery, isIndexing: SearchMessageStore.getIsIndexing(searchTabFetchId), isHistoricalIndexing: SearchMessageStore.getIsHistoricalIndexing(searchTabFetchId), documentsIndexed: SearchMessageStore.getDocumentsIndexed(searchTabFetchId) };
    return obj2;
  });
  ({ searchResultsQuery, isIndexing, isHistoricalIndexing } = stateFromStoresObject);
  documentsIndexed = stateFromStoresObject.documentsIndexed;
  let obj2 = searchContext(isFocused[9]);
  const obj3 = { searchContext, tab, hasListItems: length > 0 };
  const messageSearchErrorScreen = obj2.useMessageSearchErrorScreen(obj3);
  hasError = messageSearchErrorScreen.hasError;
  ({ isErrorFullscreen, isErrorToast } = messageSearchErrorScreen);
  showErrorToast = messageSearchErrorScreen.showErrorToast;
  const errorText = messageSearchErrorScreen.errorText;
  const tmp6 = smartSearchStatus === searchContext(isFocused[10]).SmartSearchStatus.LOADING || smartSearchStatus === searchContext(isFocused[10]).SmartSearchStatus.LOADED;
  let tmp7 = isIndexing;
  if (!tmp7) {
    tmp7 = isErrorFullscreen && !tmp && !tmp6;
    const tmp8 = isErrorFullscreen && !tmp && !tmp6;
  }
  let tmp9 = !tmp7;
  let tmp14 = null;
  const tmp12 = tab(isFocused[11]);
  const tmp13 = documentsIndexed;
  if (tab === documentsIndexed.MESSAGES) {
    tmp14 = searchContext;
  }
  const obj4 = { searchContext: tmp14, session: tab(isFocused[12]), renderedQueryId: null, queryString: searchResultsQuery, isVisible: tab === tmp13.MESSAGES && isFocused, hasValidResults: tmp15, hasKeywordResults: tmp9, smartSearchStatus };
  tmp15 = tmp9;
  if (!tmp7) {
    tmp15 = !isFirstPageLoading;
  }
  if (tmp15) {
    tmp15 = tmp10 || smartSearchStatus === tmp2(tmp3[10]).SmartSearchStatus.LOADED;
    !isFirstPageLoading && keywordResultCount > 0 || smartSearchStatus === searchContext(isFocused[10]).SmartSearchStatus.LOADED;
  }
  if (!tmp7) {
    tmp9 = tmp10;
  }
  tmp12(obj4);
  const tmp2Result = searchContext(isFocused[13]);
  searchFetchPendingManager = tmp2Result.useSearchFetchPendingManager(searchContext);
  const items1 = [length, tmp, isFocused, hasError, searchContext, tab, searchFetchPendingManager];
  const items2 = [isFocused, tmp, searchContext, searchFetchPendingManager, tab];
  const callback = isNextPageLoading.useCallback(() => {
    if (0 !== length) {
      const tmp17 = isNextPageLoading;
      if (tmp17) {
        searchFetchPendingManager.add(tab);
      } else {
        const tmp = isFocused;
        if (tmp) {
          const tmp5 = hasError;
          if (tmp5) {
            searchFetchPendingManager.add(tab);
          } else {
            const obj = SearchPlatformUtilsDefault;
            const nextMessages = obj.fetchNextMessages(searchContext, tab);
          }
        } else {
          searchFetchPendingManager.add(tab);
        }
      }
    }
  }, items1);
  const effect = isNextPageLoading.useEffect(() => {
    const tmp = isFocused && !isNextPageLoading;
    if (tmp) {
      searchFetchPendingManager.flush(searchContext, tab);
    }
  }, items2);
  const items3 = [isErrorToast, tmp, isFocused, showErrorToast];
  const effect1 = isNextPageLoading.useEffect(() => {
    const tmp = isErrorToast && !isNextPageLoading && isFocused;
    if (tmp) {
      showErrorToast();
    }
  }, items3);
  const items4 = [documentsIndexed, isHistoricalIndexing, searchContext, tab];
  if (isIndexing) {
    const obj5 = { searchContext };
    tmp24 = isErrorToast(tmp11(tmp3[16]), obj5);
  } else {
    if (isErrorFullscreen) {
      if (!tmp) {
        if (!tmp6) {
          const obj6 = { text: errorText };
          tmp24 = isErrorToast(tmp11(tmp3[17]), obj6);
        }
      }
    }
    const obj7 = { contentContainerStyle, data, onEndReached: callback, ListHeaderComponent: tmp22, ItemSeparatorComponent, numColumns, viewabilityConfigCallbackPairs, scrollToTopKey: searchResultsQuery };
    tmp24 = isErrorToast(tmp11(tmp3[18]), obj7);
  }
  return tmp24;
};
export function trackMessageItemPress(messageId) {
  let channelId;
  let id;
  let index;
  let searchContext;
  messageId = messageId.messageId;
  ({ searchContext, channelId, index } = messageId);
  const message = SearchMessageStore.getMessage(messageId);
  const obj = { searchContext, channelId, messageId, userId: id, index, entityType: constants.MESSAGE };
  id = undefined;
  const trackSearchResultClicked = TrackingDefault.trackSearchResultClicked;
  if (message != null) {
    const author = message.author;
    if (author != null) {
      id = author.id;
    }
  }
  const result = trackSearchResultClicked(obj);
}
