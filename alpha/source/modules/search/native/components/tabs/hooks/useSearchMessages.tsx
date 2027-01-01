// Module ID: 20103
// Function ID: 20104
// Name: useSearchMessages
// Dependencies: [8480, 12629, 504, 12622, 2]
// Exports: useSearchMessages

// Module 20103 (useSearchMessages)
import SearchUtils from "SearchUtils" /* 12622 */;
import SearchMessageStore from "SearchMessageStore" /* 8480 */;
import SearchQueryStore from "SearchQueryStore" /* 12629 */;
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
