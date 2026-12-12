// Module ID: 19661
// Function ID: 19662
// Name: useSearchMessages
// Dependencies: [8309, 13337, 504, 13330, 2]
// Exports: useSearchMessages

// Module 19661 (useSearchMessages)
import SearchUtils from "SearchUtils" /* 13330 */;
import SearchMessageStore from "SearchMessageStore" /* 8309 */;
import SearchQueryStore from "SearchQueryStore" /* 13337 */;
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
