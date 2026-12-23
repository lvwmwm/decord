// Module ID: 20014
// Function ID: 20015
// Name: useSearchMessages
// Dependencies: [8479, 12400, 504, 12393, 2]
// Exports: useSearchMessages

// Module 20014 (useSearchMessages)
import SearchUtils from "SearchUtils" /* 12393 */;
import SearchMessageStore from "SearchMessageStore" /* 8479 */;
import SearchQueryStore from "SearchQueryStore" /* 12400 */;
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
