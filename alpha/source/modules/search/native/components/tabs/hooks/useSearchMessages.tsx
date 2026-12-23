// Module ID: 20012
// Function ID: 20013
// Name: useSearchMessages
// Dependencies: [8477, 12398, 504, 12391, 2]
// Exports: useSearchMessages

// Module 20012 (useSearchMessages)
import SearchUtils from "SearchUtils" /* 12391 */;
import SearchMessageStore from "SearchMessageStore" /* 8477 */;
import SearchQueryStore from "SearchQueryStore" /* 12398 */;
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
