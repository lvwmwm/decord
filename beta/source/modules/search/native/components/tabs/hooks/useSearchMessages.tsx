// Module ID: 19469
// Function ID: 19470
// Name: useSearchMessages
// Dependencies: [8240, 13227, 504, 13220, 2]
// Exports: useSearchMessages

// Module 19469 (useSearchMessages)
import SearchUtils from "SearchUtils" /* 13220 */;
import SearchMessageStore from "SearchMessageStore" /* 8240 */;
import SearchQueryStore from "SearchQueryStore" /* 13227 */;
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
