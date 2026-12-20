// Module ID: 19681
// Function ID: 19682
// Name: useSearchMessages
// Dependencies: [8310, 13344, 504, 13337, 2]
// Exports: useSearchMessages

// Module 19681 (useSearchMessages)
import SearchUtils from "SearchUtils" /* 13337 */;
import SearchMessageStore from "SearchMessageStore" /* 8310 */;
import SearchQueryStore from "SearchQueryStore" /* 13344 */;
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
