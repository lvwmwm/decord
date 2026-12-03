// Module ID: 19591
// Function ID: 19592
// Name: useSearchMessages
// Dependencies: [8204, 13057, 504, 13050, 2]
// Exports: useSearchMessages

// Module 19591 (useSearchMessages)
import SearchUtils from "SearchUtils" /* 13050 */;
import SearchMessageStore from "SearchMessageStore" /* 8204 */;
import SearchQueryStore from "SearchQueryStore" /* 13057 */;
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
