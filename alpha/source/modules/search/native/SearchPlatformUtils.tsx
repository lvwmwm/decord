// Module ID: 12226
// Function ID: 12227
// Name: SearchPlatformUtils
// Dependencies: [12227, 8379, 12241, 9188, 12243, 1071, 12228, 12234, 8993, 1409, 7061, 1382, 2026, 6032, 1383, 10649, 575, 5127, 12248, 12257, 12270, 12249, 12275, 12, 12229, 12276, 558, 2]
// Exports: delayUntilNavigationComplete, getFiles, getGridItemSpacingStyles, getLinks, getMedia, getMediaGridItemStyles, getMediaViewerSources, getUrlIcon, performKeyboardAwareNavigation, toSearchBarTag

// Module 12226 (SearchPlatformUtils)
import nativeDefault from "native" /* 575 */;
import PlatformUtils from "PlatformUtils" /* 1382 */;
import URLUtilsDefault from "URLUtils" /* 1383 */;
import FlagUtils from "FlagUtils" /* 1409 */;
import KeyboardManagerUtils from "KeyboardManagerUtils" /* 2026 */;
import LinkIcon from "LinkIcon" /* 6032 */;
import useKeyboardIsOpen from "useKeyboardIsOpen" /* 7061 */;
import MediaSourceUtil from "MediaSourceUtil" /* 8993 */;
import ClydeIcon from "ClydeIcon" /* 10649 */;
import SmartSearchConstants from "SmartSearchConstants" /* 12228 */;
import SmartSearchUtils from "SmartSearchUtils" /* 12229 */;
import SearchUtils from "SearchUtils" /* 12234 */;
import TrackingDefault from "Tracking" /* 12248 */;
import SearchPlatformActionCreatorsDefault from "SearchPlatformActionCreators" /* 12257 */;
import SearchActionCreatorsDefault from "SearchActionCreators" /* 12270 */;
import SmartSearchActionCreatorsAll from "SmartSearchActionCreators" /* 12275 */;
import SuggestedSearchStore from "SuggestedSearchStore" /* 12227 */;
import SearchMessageStore from "SearchMessageStore" /* 8379 */;
import SearchQueryStore from "SearchQueryStore" /* 12241 */;
import SearchConstants from "SearchConstants" /* 9188 */;
import SearchPlatformConstants from "SearchPlatformConstants" /* 12243 */;
import Constants from "Constants" /* 1071 */;
import "module_12";
import module_12_mod from "module_12" /* 12 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, mediaIndex;

let SEARCH_TEXT_INPUT_DEBOUNCE_TIME;
let c10;
let c9;
let closure_12;
let closure_14;
let closure_15;
let closure_16;
let closure_17;
let closure_18;
let map1;
let metroImportAll;
let metroImportDefault;
let module_12;
let tmp6;
let unpackModuleId;
const SuggestedSearchActionCreators = tmp6(12276);
function performKeyboardAwareNavigation(fn) {
  let closure_0 = fn;
  const obj = useKeyboardIsOpen;
  if (obj.getKeyboardIsOpen()) {
    const tmpResult = PlatformUtils;
    if (tmpResult.isIOS()) {
      const tmpResult2 = KeyboardManagerUtils;
      const result = tmpResult2.dismissGlobalKeyboard();
      const _setTimeout = setTimeout;
      const timerId = setTimeout(() => closure_0(), 100);
    }
  }
  fn();
}
function delayUntilNavigationComplete(arg0) {
  let closure_0 = arg0;
  const timerId = setTimeout(() => closure_0(), 200);
}
function getUrlIcon(target) {
  if (null == target) {
    return LinkIcon.LinkIcon;
  } else {
    const obj = URLUtilsDefault;
    const tmp10 = importDefault;
    if (null == obj.safeParseWithQuery(target)) {
      return LinkIcon.LinkIcon;
    } else {
      const tmp10Result = tmp10(1383);
      if (tmp10Result.isDiscordUrl(target)) {
        return ClydeIcon.ClydeIcon;
      } else {
        let num = 0;
        if (0 < length.length) {
          const REGEX = tmp2.REGEX;
          const Icon = tmp2.Icon;
          while (null == REGEX.exec(target)) {
            num = num + 1;
          }
          return Icon;
        }
        return LinkIcon.LinkIcon;
      }
    }
  }
}
function getGridItemBorderStyles(numItems) {
  let itemIndex;
  let numColumns;
  let tmp4;
  ({ itemIndex, numColumns } = numItems);
  const rounded = Math.ceil(numItems.numItems / numColumns);
  if (0 === itemIndex) {
    tmp4 = { borderTopLeftRadius: nativeDefault.radii.lg };
    const obj2 = { borderTopLeftRadius: nativeDefault.radii.lg };
  } else if (itemIndex === numColumns - 1) {
    tmp4 = { borderTopRightRadius: nativeDefault.radii.lg };
    const obj3 = { borderTopRightRadius: nativeDefault.radii.lg };
  } else {
    if (itemIndex % numColumns == 0) {
      if (tmp2 === tmp3) {
        tmp4 = { borderBottomLeftRadius: nativeDefault.radii.lg };
        const obj4 = { borderBottomLeftRadius: nativeDefault.radii.lg };
      }
    }
    if (itemIndex === rounded * numColumns - 1) {
      tmp4 = { borderBottomRightRadius: nativeDefault.radii.lg };
      const obj = { borderBottomRightRadius: nativeDefault.radii.lg };
    }
  }
  return tmp4;
}
function getMediaGridItemStyles(numItems) {
  let itemIndex;
  let numColumns;
  let obj5;
  ({ itemIndex, numColumns } = numItems);
  const spacing = numItems.spacing;
  const obj = {};
  const obj2 = { itemIndex, numItems: numItems.numItems, numColumns };
  const merged = Object.assign(getGridItemBorderStyles(obj2));
  const result = spacing * (numColumns - 1) / numColumns;
  const result1 = itemIndex % numColumns;
  if (0 === result1) {
    obj5 = { marginEnd: result };
    const obj3 = { marginEnd: result };
  } else if (numColumns - 1 === result1) {
    obj5 = { marginStart: result };
    const obj4 = { marginStart: result };
  } else {
    obj5 = { marginHorizontal: result / 2 };
  }
  const merged1 = Object.assign(obj5);
  return obj;
}
function getGridItemSpacingStyles(numColumns) {
  numColumns = numColumns.numColumns;
  const result = numColumns.spacing * (numColumns - 1) / numColumns;
  const result1 = numColumns.itemIndex % numColumns;
  if (0 === result1) {
    return { marginEnd: result };
  } else if (numColumns - 1 === result1) {
    return { marginStart: result };
  } else {
    return { marginHorizontal: result / 2 };
  }
}
function toSearchBarTag(id) {
  return { id: id.text, text: id.text };
}
function getInitialFetchLimit(arg0) {
  return Math.min(unpackModuleId[arg0], metroImportAll);
}
function getNextFetchLimit(arg0) {
  return Math.min(2 * unpackModuleId[arg0], metroImportAll);
}
function onInitialFetchMessagesSuccess(tabEntries) {
  let contextualProperties;
  let searchContext;
  tabEntries = tabEntries.tabEntries;
  ({ searchContext, contextualProperties } = tabEntries);
  if (tabEntries.every((item) => {
    let tmp;
    [, tmp] = item;
    return 0 === tmp.total_results || null == tmp.total_results;
  })) {
    const tmp = importDefault;
    const obj2 = { searchContext, contextualProperties };
    const obj = TrackingDefault;
    const result = obj.trackSearchEmptyMessageResult(obj2);
  }
}
function onFetchMessagesStart(searchQueryString) {
  searchQueryString = searchQueryString.searchQueryString;
  const searchContext = searchQueryString.searchContext;
  const obj = SearchPlatformActionCreatorsDefault;
  obj.updateSearchQuery(searchContext, (setSearchResultsQuery) => setSearchResultsQuery.setSearchResultsQuery(searchQueryString));
}
function fetchInitialMessages(searchContext) {
  let SearchResultExactCountEnabled;
  let obj8;
  let tmp3;
  let tmp5Result;
  _require = searchContext;
  const isInitialSearchQueryResult = SearchQueryStore.isInitialSearchQuery(searchContext);
  const queryString = SearchQueryStore.getQueryString(searchContext);
  if (isInitialSearchQueryResult) {
    const type = searchContext.type;
    if (constants6.GUILD_CHANNEL !== type) {
      let tmp4;
      if (constants6.CHANNEL !== type) {
        tmp4 = closure_10;
      }
      tmp3 = tmp4;
    }
    tmp4 = closure_7;
  } else {
    tmp3 = closure_9;
  }
  let obj = require("SearchUtils");
  const searchTabFetchId = obj.getSearchTabFetchId(searchContext, tmp3[0], queryString);
  const obj2 = SearchMessageStore;
  if (!SearchMessageStore.getIsFetching(searchTabFetchId)) {
    const obj3 = queryString(12270);
    const result = obj3.clearAllSearchMesssages();
    const obj5 = { searchContext };
    const obj4 = queryString(12248);
    obj4.trackSearchStarted(obj5);
    const obj6 = queryString(12248);
    const queryContextualProperties = obj6.getQueryContextualProperties(searchContext);
    const obj7 = {
      contextualProperties: queryContextualProperties,
      searchContext,
      searchTabs: tmp3,
      searchQueryString: queryString,
      getId(MESSAGES) {
          const obj = SearchUtils;
          return obj.getSearchTabFetchId(searchContext, MESSAGES, queryString);
        },
      getLimit: getInitialFetchLimit,
      onFetchStart: onFetchMessagesStart,
      onFetchSuccess: onInitialFetchMessagesSuccess,
      pagination: obj8,
      trackExactTotalHits: SearchResultExactCountEnabled.getSetting(),
      searchMode: constants5.NEWEST,
      searchAnalyticsIds: tmp5Result.getSearchAnalyticsIds(searchContext, queryString(12249))
    };
    const fetchTabMessages = queryString(12270).fetchTabMessages;
    queryString(12270);
    let cursor = obj2.getCursor(searchTabFetchId);
    if (cursor == null) {
      cursor = null;
    }
    obj8 = { cursor };
    SearchResultExactCountEnabled = require("UserSettings").SearchResultExactCountEnabled;
    tmp5Result = require("SearchUtils");
    const tabMessages = fetchTabMessages(obj7);
    const obj9 = { searchContext, searchQueryString: queryString, SearchSessionAnalyticsManager: queryString(12249) };
    const fetchAnswer = SmartSearchActionCreatorsAll.fetchAnswer;
    SmartSearchActionCreatorsAll;
    const answer = fetchAnswer(obj9);
  }
}
function syncAutocomplete(searchContext) {
  const queryString = SearchQueryStore.getQueryString(searchContext, true);
  const obj = SearchUtils;
  const tokenizeQueryResult = obj.tokenizeQuery(queryString);
  const obj2 = SearchUtils;
  const selectionScope = obj2.getSelectionScope(tokenizeQueryResult, queryString.length - 1, queryString.length - 1);
  const obj3 = SearchActionCreatorsDefault;
  const obj4 = { searchContext, tokens: tokenizeQueryResult, cursorScope: selectionScope, queryString };
  const result = obj3.updateAutocompleteQuery(obj4);
}
({ CHANNEL_SEARCH_INITIAL_MESSAGE_TABS: metroImportDefault, MAX_SEARCH_RESULTS_LIMIT: metroImportAll, MESSAGE_SEARCH_RESULT_TABS: c9, SEARCH_INITIAL_MESSAGE_TABS: c10, SEARCH_TABS_TO_SEARCH_QUERY_LIMITS: unpackModuleId, SearchFileTypes: closure_12, SearchLinkTypes: map1, SearchMediaTypes: closure_14 } = SearchConstants);
({ PLATFORM_REGEX_ICON_PAIRS: closure_15, SEARCH_TEXT_INPUT_DEBOUNCE_TIME } = SearchPlatformConstants);
({ MessageFlags: closure_16, SearchModes: closure_17, SearchTypes: closure_18 } = Constants);
let closure_19 = SmartSearchConstants.SUGGESTED_SEARCHES_WINDOW_SIZE;
let obj = {
  performKeyboardAwareNavigation,
  delayUntilNavigationComplete,
  getUrlIcon,
  getGridItemBorderStyles,
  getMediaGridItemStyles,
  getGridItemSpacingStyles,
  toSearchBarTag,
  fetchInitialMessages,
  fetchInitialMessagesDebounced: module_12.debounce(fetchInitialMessages, SEARCH_TEXT_INPUT_DEBOUNCE_TIME),
  fetchNextMessages(searchContext, tab, onFetchSuccess) {
    let SearchResultExactCountEnabled2;
    let items;
    let obj5;
    let tmp17;
    let tmp2Result;
    _require = searchContext;
    const queryString = SearchQueryStore.getQueryString(searchContext);
    let obj = require("SearchUtils");
    const searchTabFetchId = obj.getSearchTabFetchId(searchContext, tab, queryString);
    const bound = Math.min(closure_11[tab], closure_8);
    const obj2 = require("SearchUtils");
    const searchTabFetchId1 = obj2.getSearchTabFetchId(searchContext, tab, queryString);
    let flag = true;
    if (SearchMessageStore.getIsInitialFetchComplete(searchTabFetchId1)) {
      let tmp10;
      const cursor = obj3.getCursor(searchTabFetchId1);
      const totalCount = obj3.getTotalCount(searchTabFetchId1);
      const messages = obj3.getMessages(searchTabFetchId1);
      const SearchResultExactCountEnabled = require("UserSettings").SearchResultExactCountEnabled;
      if (SearchResultExactCountEnabled.getSetting()) {
        tmp10 = null != cursor && null != totalCount && null != messages && messages.length < totalCount;
      } else {
        tmp10 = null != cursor;
      }
      flag = tmp10;
    }
    const isFetching = obj3.getIsFetching(searchTabFetchId);
    let tmp14 = !flag;
    if (flag) {
      tmp14 = !obj3.getIsInitialFetchComplete(searchTabFetchId);
    }
    if (!tmp14) {
      tmp14 = isFetching;
    }
    let tabMessages = !tmp14;
    if (tabMessages) {
      const obj4 = {
        contextualProperties: SearchMessageStore.getContextualProperties(searchTabFetchId),
        searchContext,
        searchTabs: items,
        searchQueryString: queryString,
        getLimit: getNextFetchLimit,
        getId(MESSAGES) {
            const obj = SearchUtils;
            return obj.getSearchTabFetchId(searchContext, MESSAGES, queryString);
          },
        onFetchStart: onFetchMessagesStart,
        onFetchSuccess,
        pagination: obj5,
        trackExactTotalHits: SearchResultExactCountEnabled2.getSetting(),
        searchMode: constants5.NEWEST,
        searchAnalyticsIds: tmp2Result.getSearchAnalyticsIds(searchContext, tmp17(12249))
      };
      const fetchTabMessages = queryString(12270).fetchTabMessages;
      queryString(12270);
      items = [tab];
      let cursor1 = obj3.getCursor(searchTabFetchId);
      tmp17 = queryString;
      if (cursor1 == null) {
        cursor1 = null;
      }
      obj5 = { cursor: cursor1 };
      SearchResultExactCountEnabled2 = require("UserSettings").SearchResultExactCountEnabled;
      tmp2Result = require("SearchUtils");
      tabMessages = fetchTabMessages(obj4);
    }
    return tabMessages;
  },
  syncAutocomplete,
  syncAutocompleteDebounced: module_12.debounce(syncAutocomplete, SEARCH_TEXT_INPUT_DEBOUNCE_TIME),
  navigateToSearchWithPrefetch(rootNavigationRef, searchContext) {
    const obj = SearchActionCreatorsDefault;
    const result = obj.initializeAutocomplete(searchContext);
    const obj2 = SearchPlatformActionCreatorsDefault;
    const result1 = obj2.initializeSearchQuery(searchContext);
    fetchInitialMessages(searchContext);
    const obj3 = SmartSearchUtils;
    const smartSearchQuery = obj3.getSmartSearchQuery(searchContext, "");
    if (null != smartSearchQuery) {
      const hasSuggestionsResult = SuggestedSearchStore.hasSuggestions(smartSearchQuery);
      const tmp6Result = SuggestedSearchActionCreators;
      if (hasSuggestionsResult) {
        const result2 = tmp6Result.advanceSuggestedSearches(smartSearchQuery, tmp(12249), closure_19);
      } else {
        const initialSuggestedSearches = tmp6Result.fetchInitialSuggestedSearches(smartSearchQuery, tmp(12249));
      }
    }
    const obj4 = { searchContext };
    rootNavigationRef.navigate("search", obj4);
  },
  subscribeSearchQueryState(searchContext, fn, fn2, arg3) {
    let closure_0 = searchContext;
    let closure_1 = fn;
    let closure_2 = fn2;
    let tmp = arg3;
    function callback() {
      const tmp = f104599(SearchQueryStore.getManager(searchContext));
      if (null == closure_3) {
        closure_3 = tmp;
        f104600(tmp, closure_3);
      }
    }
    const tmp2 = fn(SearchQueryStore.getManager(searchContext));
    let closure_3 = tmp2;
    const obj = SearchQueryStore;
    if (arg3) {
      tmp = null != tmp2;
    }
    if (tmp) {
      fn2(closure_3, undefined);
    }
    obj.addChangeListener(callback);
    return () => SearchQueryStore.removeChangeListener(callback);
  },
  subscribeTextInputValue(searchContext, debounceResult, arg2) {
    let flag = arg2;
    let closure_0 = searchContext;
    const f104599 = (getTextInputValue) => {
      const obj = { textInputValue: getTextInputValue.getTextInputValue(), textInputChangedFromInput: getTextInputValue.getTextValueChangedFromInput() };
      return obj;
    };
    const f104600 = (textInputValue, textInputValue2) => {
      let textInputValue1;
      textInputValue = textInputValue.textInputValue;
      const tmp = closure_0;
      if (textInputValue2 != null) {
        textInputValue1 = textInputValue2.textInputValue;
      }
      tmp(textInputValue, textInputValue1, textInputValue.textInputChangedFromInput);
    };
    function callback() {
      const tmp = f104599(SearchQueryStore.getManager(searchContext));
      if (null == closure_3) {
        closure_3 = tmp;
        f104600(tmp, closure_3);
      }
    }
    let obj = SearchQueryStore;
    const manager = SearchQueryStore.getManager(searchContext);
    const obj2 = { textInputValue: manager.getTextInputValue(), textInputChangedFromInput: manager.getTextValueChangedFromInput() };
    let closure_3 = obj2;
    if (arg2) {
      flag = true;
    }
    if (flag) {
      let tmp = debounceResult(obj2.textInputValue, undefined, obj2.textInputChangedFromInput);
    }
    obj.addChangeListener(callback);
    return () => SearchQueryStore.removeChangeListener(callback);
  }
};
module_12 = module_12_mod;
let result = size.fileFinishedImporting("modules/search/native/SearchPlatformUtils.tsx");

export default obj;
export function getMedia(channelDetailsSearchContext, found) {
  let guildIdFromSearchContext;
  let obj = guildIdFromSearchContext(12234);
  guildIdFromSearchContext = obj.getGuildIdFromSearchContext(channelDetailsSearchContext);
  const items = [];
  let item = found.forEach((getContentMessage) => {
    let closure_0 = getContentMessage;
    mediaIndex = 0;
    const contentMessage = getContentMessage.getContentMessage();
    const attachments = contentMessage.attachments;
    if (attachments != null) {
      const item = attachments.forEach((attachment, index) => {
        const obj = MediaSourceUtil;
        if (!obj.isThumbnailAttachment(attachment)) {
          const tmpResult = MediaSourceUtil;
          if (tmpResult.isValidImageAttachment(attachment)) {
            const tmpResult3 = MediaSourceUtil;
            const result = tmpResult3.extractMediaFromAttachment(attachment, getContentMessage, index, guildIdFromSearchContext);
            const tmp4 = getContentMessage;
            if (null != result) {
              const obj2 = { type: constants.ATTACHMENT, attachment, messageId: null, channelId: null, author: null, mediaIndex, sources: result };
              ({ id: obj5.messageId, channel_id: obj5.channelId, author: obj5.author } = tmp4);
              items.push(obj2);
              mediaIndex = mediaIndex + 1;
            }
          } else {
            MediaSourceUtil;
          }
        }
      });
    }
    const embeds = contentMessage.embeds;
    if (embeds != null) {
      const item1 = embeds.forEach((embed, index) => {
        const obj = MediaSourceUtil;
        if (obj.isValidImageEmbed(embed)) {
          const tmpResult = MediaSourceUtil;
          const result = tmpResult.extractMediaFromEmbed(embed, getContentMessage, contentMessage, index, guildIdFromSearchContext);
          const tmp4 = getContentMessage;
          if (null != result) {
            const obj2 = { type: constants.EMBED, embed, messageId: null, channelId: null, author: null, mediaIndex, sources: result };
            ({ id: obj4.messageId, channel_id: obj4.channelId, author: obj4.author } = tmp4);
            items.push(obj2);
            mediaIndex = mediaIndex + 1;
          }
        } else {
          MediaSourceUtil;
        }
      });
    }
    let obj = guildIdFromSearchContext(dependencyMap[8]);
    let result = obj.extractMediaFromMessageComponents(getContentMessage, contentMessage, closure_0);
    const iter = result[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let obj6 = { type: constants.COMPONENT, messageId: null, channelId: null, author: null, mediaIndex, sources: null, unfurledMediaItem: null };
      ({ id: obj2.messageId, channel_id: obj2.channelId, author: obj2.author } = getContentMessage);
      ({ sources: obj2.sources, unfurledMediaItem: obj2.unfurledMediaItem } = nextResult);
      let arr = mediaIndex.push(obj6);
      mediaIndex = mediaIndex + 1;
      continue;
    }
    const obj3 = guildIdFromSearchContext(dependencyMap[9]);
    if (obj3.hasFlag(contentMessage.flags, constants2.IS_VOICE_MESSAGE)) {
      const obj7 = { type: constants.AUDIO, messageId: null, channelId: null, author: null, mediaIndex };
      ({ id: obj4.messageId, channel_id: obj4.channelId, author: obj4.author } = getContentMessage);
      mediaIndex.push(obj7);
      mediaIndex = mediaIndex + 1;
    }
  });
  return items;
}
export function getMediaViewerSources(media) {
  const items = [];
  const iter = media[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    if (nextResult.type !== constants3.AUDIO) {
      let arr = items.push(tmp2.sources);
    }
    continue;
  }
  return items;
}
export function getFiles(getContentMessage) {
  const items = [];
  const contentMessage = getContentMessage.getContentMessage();
  const attachments = contentMessage.attachments;
  if (attachments != null) {
    const item = attachments.forEach((attachment, fileIndex) => {
      const obj = MediaSourceUtil;
      if (!obj.isValidImageAttachment(attachment)) {
        const tmpResult = MediaSourceUtil;
        if (!tmpResult.isValidVideoAttachment(attachment)) {
          const push = items.push;
          const obj2 = { type: null, messageId: null, channelId: null, author: null, fileIndex: null, attachment: null };
          const tmpResult2 = FlagUtils;
          if (tmpResult2.hasFlag(contentMessage.flags, constants2.IS_VOICE_MESSAGE)) {
            obj2.type = constants.AUDIO;
            ({ id: obj4.messageId, channel_id: obj4.channelId, author: obj4.author } = getContentMessage);
            obj2.fileIndex = fileIndex;
            obj2.attachment = attachment;
            push(obj2);
          } else {
            obj2.type = constants.ATTACHMENT;
            ({ id: obj4.messageId, channel_id: obj4.channelId, author: obj4.author } = getContentMessage);
            obj2.fileIndex = fileIndex;
            obj2.attachment = attachment;
            push(obj2);
          }
        }
      }
      const obj3 = { type: constants.MEDIA_ATTACHMENT, messageId: getContentMessage.id, channelId: getContentMessage.channel_id, author: getContentMessage.author, fileIndex, attachment };
      items.push(obj3);
    });
  }
  return items;
}
export function getLinks(searchContext, getContentMessage) {
  let contentMessage;
  _require = getContentMessage;
  let obj = require("SearchUtils");
  const guildIdFromSearchContext = obj.getGuildIdFromSearchContext(searchContext);
  const items = [];
  contentMessage = getContentMessage.getContentMessage();
  let linkIndex = 0;
  const embeds = contentMessage.embeds;
  if (embeds != null) {
    const item = embeds.forEach((embed, index) => {
      const obj = MediaSourceUtil;
      if (obj.isValidImageEmbed(embed)) {
        const tmpResult = MediaSourceUtil;
        const result = tmpResult.extractMediaFromEmbed(embed, getContentMessage, contentMessage, index, guildIdFromSearchContext);
        const tmp4 = getContentMessage;
        if (null != result) {
          const obj2 = { type: map1.EMBED, messageId: null, channelId: null, author: null, linkIndex, sources: result, embed };
          ({ id: obj4.messageId, channel_id: obj4.channelId, author: obj4.author } = tmp4);
          items.push(obj2);
          linkIndex = linkIndex + 1;
        }
      } else {
        MediaSourceUtil;
      }
    });
  }
  if (0 === items.length) {
    let tmp4 = constants2;
    const obj3 = { type: constants2.TEXT, messageId: null, channelId: null, author: null, linkIndex: 0 };
    ({ id: obj2.messageId, channel_id: obj2.channelId, author: obj2.author } = getContentMessage);
    items.push(obj3);
  }
  return items;
}
export { performKeyboardAwareNavigation };
export { delayUntilNavigationComplete };
export { getUrlIcon };
export { getGridItemBorderStyles };
export { getMediaGridItemStyles };
export { getGridItemSpacingStyles };
export { toSearchBarTag };
