// Module ID: 20030
// Function ID: 20031
// Name: useSearchMessages
// Dependencies: [8481, 12406, 504, 12399, 2]
// Exports: useSearchMessages

// Module 20030 (useSearchMessages)
import SearchUtils from "SearchUtils" /* 12399 */;
import SearchMessageStore from "SearchMessageStore" /* 8481 */;
import SearchQueryStore from "SearchQueryStore" /* 12406 */;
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
