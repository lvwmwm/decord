// Module ID: 19108
// Function ID: 19109
// Name: useSearchMessages
// Dependencies: [7011, 13367, 504, 13360, 2]
// Exports: useSearchMessages

// Module 19108 (useSearchMessages)
import SearchUtils from "SearchUtils" /* 13360 */;
import SearchMessageStore from "SearchMessageStore" /* 7011 */;
import SearchQueryStore from "SearchQueryStore" /* 13367 */;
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
