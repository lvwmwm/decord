// Module ID: 19680
// Function ID: 19681
// Name: useSearchMessages
// Dependencies: [8310, 13343, 504, 13336, 2]
// Exports: useSearchMessages

// Module 19680 (useSearchMessages)
import SearchUtils from "SearchUtils" /* 13336 */;
import SearchMessageStore from "SearchMessageStore" /* 8310 */;
import SearchQueryStore from "SearchQueryStore" /* 13343 */;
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
