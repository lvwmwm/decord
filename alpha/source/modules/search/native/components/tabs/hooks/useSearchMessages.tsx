// Module ID: 19804
// Function ID: 19805
// Name: useSearchMessages
// Dependencies: [8382, 12043, 504, 12036, 2]
// Exports: useSearchMessages

// Module 19804 (useSearchMessages)
import SearchUtils from "SearchUtils" /* 12036 */;
import SearchMessageStore from "SearchMessageStore" /* 8382 */;
import SearchQueryStore from "SearchQueryStore" /* 12043 */;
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
