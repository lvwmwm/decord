// Module ID: 20035
// Function ID: 20036
// Name: useSearchMessages
// Dependencies: [8482, 12408, 504, 12401, 2]
// Exports: useSearchMessages

// Module 20035 (useSearchMessages)
import SearchUtils from "SearchUtils" /* 12401 */;
import SearchMessageStore from "SearchMessageStore" /* 8482 */;
import SearchQueryStore from "SearchQueryStore" /* 12408 */;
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
