// Module ID: 18207
// Function ID: 18208
// Name: CollectiblesShopSearch
// Dependencies: [19, 17, 1073, 1071, 21, 5310, 575, 1259, 1507, 1635, 18208, 18209, 18211, 1114, 1272, 8178, 6959, 7491, 18212, 6789, 8826, 2]
// Exports: default

// Module 18207 (CollectiblesShopSearch)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import v1 from "v1" /* 1272 */;
import reactDefault from "react" /* 6789 */;
import react_mod from "react" /* 19 */;
import CollectiblesShopConstants from "CollectiblesShopConstants" /* 1073 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5310 */;
import size from "module_2" /* 2 */;

let c10;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let tmp3;
let unpackModuleId;
const CollectiblesAnalyticsContext = tmp3(8826);
let react = react_mod;
const View = react_native.View;
({ CollectiblesSearchBarCTAName: hasOwnProperty, CollectiblesSearchBarTileType: metroRequire, CollectiblesSearchInputMethod: metroImportDefault, SHOP_SEARCH_QUERY_MAX_LENGTH: metroImportAll } = CollectiblesShopConstants);
const AnalyticEvents = Constants.AnalyticEvents;
({ jsx: c10, jsxs: unpackModuleId } = Fragment);
let closure_12 = createStyles.createStyles((paddingTop) => {
  const obj = { container: { flex: 1 }, topRow: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingTop, paddingBottom: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_16 }, searchField: { flex: 1 } };
  ({ flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingTop, paddingBottom: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_16 });
  return obj;
});
function CollectiblesShopSearchContent(sessionId) {
  let closure_3;
  let intl2;
  let items5;
  let items6;
  let obj8;
  let placeholder_text;
  sessionId = sessionId.sessionId;
  let filterState;
  let obj = sessionId(filterState[8]);
  const stackNavigation = obj.useStackNavigation();
  const tmp2 = closure_12(stackNavigation(filterState[9])().top);
  let obj2 = sessionId(filterState[10]);
  const collectiblesShopSearchRequests = obj2.useCollectiblesShopSearchRequests();
  let obj3 = sessionId(filterState[11]);
  filterState = obj3.useFilterState((onSetSearchQuery) => onSetSearchQuery.onSetSearchQuery);
  const tmp5 = stackNavigation(filterState[12])();
  react = tmp5;
  const intl = sessionId(filterState[13]).intl;
  const stringResult = intl.string(sessionId(filterState[13]).t.arz34K);
  let c4 = stringResult;
  const items = [stackNavigation, sessionId];
  const effect = react.useEffect(() => {
    let collectibles_shop_session_id;
    return stackNavigation.addListener("beforeRemove", () => {
      const SEARCH_BACK = constants.SEARCH_BACK;
      const obj = stackNavigation(filterState[7]);
      const obj2 = { collectibles_shop_session_id, cta_name: SEARCH_BACK, page_type: "search", tile_type: constants2.SEARCH };
      obj.track(constants3.COLLECTIBLES_SHOP_ELEMENT_CLICKED, obj2);
    });
  }, items);
  const items1 = [sessionId, stringResult];
  const items2 = [filterState, tmp5];
  const callback = react.useCallback(() => {
    const SEARCH_BAR = hasOwnProperty.SEARCH_BAR;
    const obj = AnalyticsUtilsDefault;
    const obj2 = { collectibles_shop_session_id: sessionId, cta_name: SEARCH_BAR, page_type: "search", tile_type: metroRequire.SEARCH };
    obj.track(AnalyticEvents.COLLECTIBLES_SHOP_ELEMENT_CLICKED, obj2);
    const obj3 = AnalyticsUtilsDefault;
    const obj4 = { collectibles_shop_session_id: sessionId, placeholder_text };
    obj3.track(AnalyticEvents.COLLECTIBLES_SHOP_SEARCH_STARTED, obj4);
  }, items1);
  const items3 = [stackNavigation];
  const callback1 = react.useCallback((nativeEvent) => {
    const str = nativeEvent.nativeEvent.text;
    const trimmed = str.trim();
    const ENTER = metroImportDefault.ENTER;
    const obj = v1;
    closure_3(trimmed, ENTER, obj.v4(), true);
    filterState(trimmed);
  }, items2);
  const items4 = [filterState, sessionId];
  const callback2 = react.useCallback(() => {
    stackNavigation.goBack();
  }, items3);
  let obj4 = { style: tmp2.container, children: items6 };
  const obj5 = { style: tmp2.topRow, children: items5 };
  const callback3 = react.useCallback(() => {
    const SEARCH_BAR_CLEAR = hasOwnProperty.SEARCH_BAR_CLEAR;
    const obj = AnalyticsUtilsDefault;
    const obj2 = { collectibles_shop_session_id: sessionId, cta_name: SEARCH_BAR_CLEAR, page_type: "search", tile_type: metroRequire.SEARCH };
    obj.track(AnalyticEvents.COLLECTIBLES_SHOP_ELEMENT_CLICKED, obj2);
    filterState("");
  }, items4);
  const obj6 = { variant: "tertiary", size: "md", accessibilityLabel: intl2.string(sessionId(filterState[13]).t["13/7kX"]), icon: closure_10(sessionId(filterState[16]).ArrowLargeLeftIcon, { size: "md", color: "redesign-button-tertiary-text" }), onPress: callback2 };
  const IconButton = sessionId(filterState[15]).IconButton;
  intl2 = sessionId(filterState[13]).intl;
  items5 = [closure_10(IconButton, obj6), ];
  const obj7 = { style: tmp2.searchField, children: closure_10(sessionId(filterState[17]).SearchBar, obj8) };
  obj8 = { size: "md", autoFocus: true, placeholder: stringResult, accessibilityLabel: stringResult, maxLength, onFocus: callback, onSubmitEditing: callback1, onClear: callback3 };
  items5[1] = closure_10(c4, obj7);
  items6 = [closure_11(c4, obj5), closure_10(stackNavigation(filterState[18]), {})];
  return closure_11(c4, obj4);
}
const result = size.fileFinishedImporting("modules/collectibles/native/CollectiblesShopSearch.tsx");

export default function _default(shopSessionId) {
  shopSessionId = undefined;
  const tmp2 = reactDefault;
  if (shopSessionId == null) {
    shopSessionId = tmp2(v1.v4);
  }
  const items = [shopSessionId];
  const memo = react.useMemo(() => ({ sessionId: shopSessionId }), items);
  const obj = { newValue: memo, children: authStore(CollectiblesShopSearchContent, { sessionId: shopSessionId }) };
  const CollectiblesAnalyticsProvider = CollectiblesAnalyticsContext.CollectiblesAnalyticsProvider;
  return authStore(CollectiblesAnalyticsProvider, obj);
};
