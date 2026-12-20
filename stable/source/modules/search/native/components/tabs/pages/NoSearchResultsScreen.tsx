// Module ID: 19704
// Function ID: 19705
// Name: NoSearchResultsScreen
// Dependencies: [19, 13344, 21, 504, 13332, 19700, 13355, 19684, 13352, 13351, 19705, 19670, 1113, 2]
// Exports: default

// Module 19704 (NoSearchResultsScreen)
import Fragment from "Fragment" /* 21 */;
import SmartSearchUtils from "SmartSearchUtils" /* 13332 */;
import TrackingDefault from "Tracking" /* 13351 */;
import react from "react" /* 19 */;
import SearchQueryStore from "SearchQueryStore" /* 13344 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let result = size.fileFinishedImporting("modules/search/native/components/tabs/pages/NoSearchResultsScreen.tsx");

export default function NoSearchResultsScreen(searchContext) {
  let tmp11;
  searchContext = searchContext.searchContext;
  let obj = searchContext(504);
  const items = [SearchQueryStore];
  const items1 = [searchContext];
  const stateFromStores = obj.useStateFromStores(items, () => SearchQueryStore.getSearchResultsQuery(searchContext), items1);
  let obj2 = react;
  const items2 = [searchContext, stateFromStores];
  const memo = react.useMemo(() => {
    const obj = SmartSearchUtils;
    return obj.getSmartSearchQuery(searchContext, stateFromStores);
  }, items2);
  const obj3 = searchContext(19700);
  const smartSearchStatus = obj3.useSmartSearchStatus(memo);
  let guildId;
  const useIsNlpSearchEnabled = searchContext(13355).useIsNlpSearchEnabled;
  searchContext(13355);
  if (memo != null) {
    guildId = memo.guildId;
  }
  const isNlpSearchEnabled = useIsNlpSearchEnabled(guildId, "fetch_answer");
  const obj4 = { searchContext, session: stateFromStores(13352), renderedQueryId: null, queryString: stateFromStores, isVisible: true, hasValidResults: false, hasKeywordResults: false, smartSearchStatus: tmp11 };
  tmp11 = null;
  const tmp10 = stateFromStores(19684);
  if (isNlpSearchEnabled) {
    tmp11 = null;
    if (null != memo) {
      tmp11 = smartSearchStatus;
    }
  }
  tmp10(obj4);
  const items3 = [searchContext];
  const effect = obj2.useEffect(() => {
    const obj = TrackingDefault;
    const obj2 = { searchContext };
    const result = obj.trackSearchEmptyResult(obj2);
  }, items3);
  if (null != memo) {
    let tmp15;
    const tmpResult = searchContext(13332);
    if (tmpResult.isSmartSearchEmptyOrErrored(smartSearchStatus)) {
      tmp15 = jsx(tmp9(19705), { smartSearchQuery: memo });
    }
    return tmp15;
  }
  stateFromStores(19670);
  const intl = tmp(1113).intl;
  tmp15 = <tmp9Result text={intl.string(searchContext(1113).t.V6nAfF)} />;
};
