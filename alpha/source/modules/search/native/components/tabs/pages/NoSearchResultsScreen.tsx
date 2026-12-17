// Module ID: 19863
// Function ID: 19864
// Name: NoSearchResultsScreen
// Dependencies: [19, 12056, 21, 504, 12044, 19859, 12067, 19843, 12064, 12063, 19864, 19829, 1114, 2]
// Exports: default

// Module 19863 (NoSearchResultsScreen)
import Fragment from "Fragment" /* 21 */;
import SmartSearchUtils from "SmartSearchUtils" /* 12044 */;
import TrackingDefault from "Tracking" /* 12063 */;
import react from "react" /* 19 */;
import SearchQueryStore from "SearchQueryStore" /* 12056 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let result = size.fileFinishedImporting("modules/search/native/components/tabs/pages/NoSearchResultsScreen.tsx");

export default function NoSearchResultsScreen(searchContext) {
  let tmp11;
  searchContext = searchContext.searchContext;
  const contextualProperties = searchContext.contextualProperties;
  let stateFromStores;
  let obj = searchContext(stateFromStores[3]);
  const items = [SearchQueryStore];
  const items1 = [searchContext];
  stateFromStores = obj.useStateFromStores(items, () => SearchQueryStore.getSearchResultsQuery(searchContext), items1);
  let obj2 = react;
  const items2 = [searchContext, stateFromStores];
  const memo = react.useMemo(() => {
    const obj = SmartSearchUtils;
    return obj.getSmartSearchQuery(searchContext, stateFromStores);
  }, items2);
  const obj3 = searchContext(stateFromStores[5]);
  const smartSearchStatus = obj3.useSmartSearchStatus(memo);
  let guildId;
  const useIsNlpSearchEnabled = searchContext(stateFromStores[6]).useIsNlpSearchEnabled;
  searchContext(stateFromStores[6]);
  if (memo != null) {
    guildId = memo.guildId;
  }
  const isNlpSearchEnabled = useIsNlpSearchEnabled(guildId, "fetch_answer");
  const obj4 = { searchContext, session: contextualProperties(stateFromStores[8]), renderedQueryId: null, queryString: stateFromStores, isVisible: true, hasValidResults: false, hasKeywordResults: false, smartSearchStatus: tmp11 };
  tmp11 = null;
  const tmp10 = contextualProperties(stateFromStores[7]);
  if (isNlpSearchEnabled) {
    tmp11 = null;
    if (null != memo) {
      tmp11 = smartSearchStatus;
    }
  }
  tmp10(obj4);
  const items3 = [searchContext, contextualProperties];
  const effect = obj2.useEffect(() => {
    const obj = TrackingDefault;
    const obj2 = { searchContext, contextualProperties };
    const result = obj.trackSearchEmptyResult(obj2);
  }, items3);
  if (null != memo) {
    let tmp15;
    const tmpResult = searchContext(stateFromStores[4]);
    if (tmpResult.isSmartSearchEmptyOrErrored(smartSearchStatus)) {
      tmp15 = jsx(tmp9(tmp2[10]), { smartSearchQuery: memo });
    }
    return tmp15;
  }
  contextualProperties(stateFromStores[11]);
  const intl = tmp(tmp2[12]).intl;
  tmp15 = <tmp9Result text={intl.string(searchContext(stateFromStores[12]).t.V6nAfF)} />;
};
