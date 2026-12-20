// Module ID: 19884
// Function ID: 19885
// Name: useSearchMessages
// Dependencies: [8379, 12241, 504, 12234, 2]
// Exports: useSearchMessages

// Module 19884 (useSearchMessages)
import SearchUtils from "SearchUtils" /* 12234 */;
import SearchMessageStore from "SearchMessageStore" /* 8379 */;
import SearchQueryStore from "SearchQueryStore" /* 12241 */;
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
