// Module ID: 19051
// Function ID: 19052
// Name: useSearchMessages
// Dependencies: [6953, 13309, 504, 13302, 2]
// Exports: useSearchMessages

// Module 19051 (useSearchMessages)
import SearchUtils from "SearchUtils" /* 13302 */;
import SearchMessageStore from "SearchMessageStore" /* 6953 */;
import SearchQueryStore from "SearchQueryStore" /* 13309 */;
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
