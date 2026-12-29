// Module ID: 20060
// Function ID: 20061
// Name: useSearchMessages
// Dependencies: [8482, 12484, 504, 12477, 2]
// Exports: useSearchMessages

// Module 20060 (useSearchMessages)
import SearchUtils from "SearchUtils" /* 12477 */;
import SearchMessageStore from "SearchMessageStore" /* 8482 */;
import SearchQueryStore from "SearchQueryStore" /* 12484 */;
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
