// Module ID: 19809
// Function ID: 19810
// Name: useSearchMessages
// Dependencies: [8382, 12045, 504, 12038, 2]
// Exports: useSearchMessages

// Module 19809 (useSearchMessages)
import SearchUtils from "SearchUtils" /* 12038 */;
import SearchMessageStore from "SearchMessageStore" /* 8382 */;
import SearchQueryStore from "SearchQueryStore" /* 12045 */;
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
