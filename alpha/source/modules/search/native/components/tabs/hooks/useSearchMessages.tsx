// Module ID: 19618
// Function ID: 19619
// Name: useSearchMessages
// Dependencies: [8304, 13322, 504, 13315, 2]
// Exports: useSearchMessages

// Module 19618 (useSearchMessages)
import SearchUtils from "SearchUtils" /* 13315 */;
import SearchMessageStore from "SearchMessageStore" /* 8304 */;
import SearchQueryStore from "SearchQueryStore" /* 13322 */;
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
