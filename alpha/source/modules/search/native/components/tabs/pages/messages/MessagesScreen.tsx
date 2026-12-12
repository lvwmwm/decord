// Module ID: 19678
// Function ID: 19679
// Name: MessagesScreen
// Dependencies: [19, 13337, 9111, 21, 13351, 13345, 19661, 504, 19584, 19663, 19637, 19662, 19679, 19668, 19654, 19593, 19681, 2]

// Module 19678 (MessagesScreen)
import Fragment from "Fragment" /* 21 */;
import SearchSessionAnalyticsManagerDefault from "SearchSessionAnalyticsManager" /* 13345 */;
import SmartSearchAnalyticsManagerDefault from "SmartSearchAnalyticsManager" /* 13351 */;
import MessageSearchResultParserDefault from "MessageSearchResultParser" /* 19637 */;
import BaseMessagesScreen from "BaseMessagesScreen" /* 19663 */;
import react from "react" /* 19 */;
import SearchQueryStore from "SearchQueryStore" /* 13337 */;
import SearchConstants from "SearchConstants" /* 9111 */;
import size from "module_2" /* 2 */;

let Pins;

let c10;
let c9;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let unpackModuleId;
({ SearchTabs: hasOwnProperty, SEARCH_FILTERS_BY_TAB: metroRequire, SearchFilter: metroImportDefault, SEARCH_PINNED_MESSAGES_LINE_CLAMP: metroImportAll, SEARCH_MESSAGES_DEFAULT_LINE_CLAMP: c9, MESSAGE_PLACEHOLDER_ITEM_SIZE: c10, SearchListItemTypes: unpackModuleId } = SearchConstants);
const jsx = Fragment.jsx;
const memoResult = react.memo(function MessagesScreen(searchContext) {
  let closure_7;
  let num;
  searchContext = searchContext.searchContext;
  const tab = searchContext.tab;
  const isFocused = searchContext.isFocused;
  let searchMessages;
  let stateFromStores;
  let closure_8;
  let memo;
  let placeholderCount;
  let item;
  let obj = searchMessages;
  let items = [tab, isFocused];
  const effect = searchMessages.useEffect(() => {
    if (tab === hasOwnProperty.MESSAGES) {
      let obj = SmartSearchAnalyticsManagerDefault;
      obj.setIsTabActive(isFocused, SearchSessionAnalyticsManagerDefault);
      return () => {
        const obj = tab(isFocused[4]);
        return obj.setIsTabActive(false, tab(isFocused[5]));
      };
    }
  }, items);
  let obj2 = searchContext(isFocused[6]);
  searchMessages = obj2.useSearchMessages(searchContext, tab);
  let obj3 = searchContext(isFocused[7]);
  const items1 = [stateFromStores];
  const items2 = [searchContext];
  stateFromStores = obj3.useStateFromStores(items1, () => SearchQueryStore.getSearchResultsQuery(searchContext), items2);
  const obj4 = searchContext(isFocused[8]);
  const onPressMessageItem = obj4.useOnPressMessageItem({ searchContext });
  const items3 = [onPressMessageItem, searchContext];
  const callback = searchMessages.useCallback((arg0, index) => {
    let channelId;
    let messageId;
    ({ channelId, messageId } = arg0);
    const obj = BaseMessagesScreen;
    const obj2 = { searchContext, channelId, messageId, index };
    const result = obj.trackMessageItemPress(obj2);
    onPressMessageItem(channelId, messageId);
  }, items3);
  Pins = searchMessages.useRef({});
  const tmp7 = callback[tab] === Pins.Pins ? closure_8 : memo;
  closure_8 = tmp7;
  const items4 = [tmp7, stateFromStores];
  memo = obj.useMemo(() => {
    const tmp = new MessageSearchResultParserDefault(stateFromStores, closure_8);
    return tmp;
  }, items4);
  const obj5 = { searchContext, tab, placeholderHeight: placeholderCount, numColumns: 1 };
  const tmp2Result = searchContext(isFocused[11]);
  const searchMessagesLoadingState = tmp2Result.useSearchMessagesLoadingState(obj5);
  placeholderCount = searchMessagesLoadingState.placeholderCount;
  const isFirstPageLoading = searchMessagesLoadingState.isFirstPageLoading;
  let length;
  const isNextPageLoading = searchMessagesLoadingState.isNextPageLoading;
  if (searchMessages != null) {
    length = searchMessages.length;
  }
  const obj6 = { searchContext, searchQueryString: stateFromStores, hasKeywordResults: num > 0, isKeywordFirstPageLoading: isFirstPageLoading };
  num = length;
  const useSmartSearchMessages = tmp2(tmp3[12]).useSmartSearchMessages;
  searchContext(isFocused[12]);
  if (length == null) {
    num = 0;
  }
  const smartSearchMessages = useSmartSearchMessages(obj6);
  item = smartSearchMessages.item;
  const items5 = [callback, item, tmp7, searchMessages, memo, placeholderCount];
  const status = smartSearchMessages.status;
  const memo1 = obj.useMemo(() => {
    let lineClamp;
    let messageSizeCacheRef;
    let num;
    const items = [];
    if (null != item) {
      items.push(tmp);
    }
    const arr2 = searchMessages;
    if (searchMessages != null) {
      item = arr2.forEach((item, index) => {
        function onPress(arg0) {
          return closure_2_6(arg0, closure_0);
        }
        let closure_0 = index;
        const element = { type: unpackModuleId.MESSAGE, props: { message: memo.parse(item), onPress, lineClamp, messageSizeCacheRef } };
        ({ message: memo.parse(item), onPress, lineClamp, messageSizeCacheRef });
        items.push(element);
      });
    }
    const obj = searchContext(isFocused[13]);
    const obj2 = { numColumns: 1, numResults: items.length, placeholderCount };
    const adjustedPlaceholderCount = obj.getAdjustedPlaceholderCount(obj2);
    for (let num = 0; num < adjustedPlaceholderCount; num = num + 1) {
      let obj3 = { type: item.MESSAGE_PLACEHOLDER, key: "message-placeholder-" + num };
      let _HermesInternal = HermesInternal;
      let push = items.push;
      let arr4 = push(obj3);
    }
    return items;
  }, items5);
  const tmp2Result4 = searchContext(isFocused[14]);
  const contentContainerStyles = tmp2Result4.useContentContainerStyles();
  tab(isFocused[9]);
  return <tmp15 data={memo1} searchContext={searchContext} tab={tab} isFocused={isFocused} contentContainerStyle={contentContainerStyles.messagesContentContainer} ItemSeparatorComponent={searchContext(isFocused[15]).MessageVerticalSeparator} viewabilityConfigCallbackPairs={searchContext(isFocused[16]).smartSearchViewabilityConfig} isFirstPageLoading={isFirstPageLoading} isNextPageLoading={isNextPageLoading} keywordResultCount={length} smartSearchStatus={status} />;
});
let result = size.fileFinishedImporting("modules/search/native/components/tabs/pages/messages/MessagesScreen.tsx");

export default memoResult;
