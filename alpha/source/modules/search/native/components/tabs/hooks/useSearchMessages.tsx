// Module ID: 19925
// Function ID: 19926
// Name: useSearchMessages
// Dependencies: [8407, 12086, 504, 12079, 2]
// Exports: useSearchMessages

// Module 19925 (useSearchMessages)
import SearchUtils from "SearchUtils" /* 12079 */;
import SearchMessageStore from "SearchMessageStore" /* 8407 */;
import SearchQueryStore from "SearchQueryStore" /* 12086 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap;

const result = size.fileFinishedImporting("modules/search/native/components/tabs/hooks/useSearchMessages.tsx");

export function useSearchMessages(searchContext, tab) {
  _require = searchContext;
  dependencyMap = tab;
  let obj = require("get initialized");
  const items = [SearchQueryStore, SearchMessageStore];
  const items1 = [searchContext, tab];
  return obj.useStateFromStores(items, () => {
    const searchResultsQuery = SearchQueryStore.getSearchResultsQuery(searchContext);
    const obj = SearchUtils;
    return SearchMessageStore.getMessages(obj.getSearchTabFetchId(searchContext, tab, searchResultsQuery));
  }, items1);
}
