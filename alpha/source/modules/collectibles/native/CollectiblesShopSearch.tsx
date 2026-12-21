// Module ID: 18420
// Function ID: 18421
// Name: CollectiblesShopSearch
// Dependencies: [19, 17, 1073, 1071, 21, 5299, 575, 1259, 18421, 18423, 5820, 18424, 8173, 1114, 2606, 17411, 1508, 1636, 18426, 18427, 1272, 6956, 7488, 18428, 6786, 8823, 2]
// Exports: default

// Module 18420 (CollectiblesShopSearch)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import v1 from "v1" /* 1272 */;
import react_native2 from "react-native" /* 5820 */;
import reactDefault from "react" /* 6786 */;
import openCollectiblesShopSearchFilterSheet from "openCollectiblesShopSearchFilterSheet" /* 18424 */;
import react_mod from "react" /* 19 */;
import CollectiblesShopConstants from "CollectiblesShopConstants" /* 1073 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

let c10;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let tmp3;
let unpackModuleId;
const CollectiblesAnalyticsContext = tmp3(8823);
function CollectiblesShopSearchFilterButton(sessionId) {
  let FiltersHorizontalIcon;
  let str;
  let str2;
  let stringResult;
  sessionId = sessionId.sessionId;
  let onClose;
  let obj = sessionId(onClose[8]);
  const filterState = obj.useFilterState(sessionId(onClose[9]).getHasActiveSearchFilters);
  const ref = react.useRef(null);
  onClose = react.useCallback(() => {
    const obj = react_native2;
    const obj2 = { ref, delay: 100 };
    const result = obj.setAccessibilityFocus(obj2);
  }, []);
  const items = [onClose, sessionId];
  const callback1 = react.useCallback(() => {
    let obj3;
    const obj2 = { analyticsContext: obj3, onClose };
    obj3 = { sessionId };
    const obj = openCollectiblesShopSearchFilterSheet;
    const result = obj.openCollectiblesShopSearchFilterSheet(obj2);
  }, items);
  let obj2 = { ref, variant: str, size: "md", accessibilityLabel: stringResult, icon: closure_10(FiltersHorizontalIcon, { size: "md", color: str2 }), onPress: callback1 };
  str = "tertiary";
  const IconButton = sessionId(onClose[12]).IconButton;
  if (filterState) {
    str = "primary";
  }
  const intl = tmp(tmp2[13]).intl;
  const string = intl.string;
  if (filterState) {
    stringResult = string(ref(tmp2[14]).Wz6nLs);
  } else {
    stringResult = string(tmp(tmp2[13]).t.UdhTtk);
  }
  str2 = "redesign-button-tertiary-text";
  FiltersHorizontalIcon = tmp(tmp2[15]).FiltersHorizontalIcon;
  if (filterState) {
    str2 = "control-primary-text-default";
  }
  return closure_10(IconButton, obj2);
}
let react = react_mod;
const View = react_native.View;
({ CollectiblesSearchBarCTAName: hasOwnProperty, CollectiblesSearchBarTileType: metroRequire, CollectiblesSearchInputMethod: metroImportDefault, SHOP_SEARCH_QUERY_MAX_LENGTH: metroImportAll } = CollectiblesShopConstants);
const AnalyticEvents = Constants.AnalyticEvents;
({ jsx: c10, jsxs: unpackModuleId } = Fragment);
let closure_12 = createStyles.createStyles((paddingTop) => {
  const obj = { container: { flex: 1 }, topRow: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12, paddingTop, paddingBottom: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_16 }, searchField: { flex: 1 } };
  ({ flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12, paddingTop, paddingBottom: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_16 });
  return obj;
});
function CollectiblesShopSearchContent(sessionId) {
  let closure_3;
  let intl2;
  let items6;
  let items7;
  let obj9;
  let placeholder_text;
  sessionId = sessionId.sessionId;
  let filterState;
  let obj = sessionId(filterState[16]);
  const stackNavigation = obj.useStackNavigation();
  const tmp2 = closure_12(stackNavigation(filterState[17])().top);
  let obj2 = sessionId(filterState[18]);
  const collectiblesShopSearchRequests = obj2.useCollectiblesShopSearchRequests();
  let obj3 = sessionId(filterState[8]);
  filterState = obj3.useFilterState((onSetSearchQuery) => onSetSearchQuery.onSetSearchQuery);
  const tmp5 = stackNavigation(filterState[19])();
  react = tmp5;
  const intl = sessionId(filterState[13]).intl;
  const stringResult = intl.string(sessionId(filterState[13]).t.arz34K);
  let c4 = stringResult;
  let obj4 = sessionId(filterState[8]);
  const filterState1 = obj4.useFilterState((searchQuery) => searchQuery.searchQuery);
  react.useRef(null);
  const ref = react.useRef(false);
  const maxLength = react.useCallback((arg0) => {
    const current = ref.current;
    const tmp = null != current && current.getText() !== arg0;
    if (tmp) {
      closure_7.current = true;
      current.setText(arg0);
      closure_7.current = false;
    }
  }, []);
  const items = [filterState1, maxLength];
  const effect = react.useEffect(() => {
    callback(filterState1);
  }, items);
  const items1 = [stackNavigation, sessionId];
  const effect1 = react.useEffect(() => {
    let collectibles_shop_session_id;
    return stackNavigation.addListener("beforeRemove", () => {
      const SEARCH_BACK = filterState1.SEARCH_BACK;
      const obj = stackNavigation(filterState[7]);
      const obj2 = { collectibles_shop_session_id, cta_name: SEARCH_BACK, page_type: "search", tile_type: ref.SEARCH };
      obj.track(constants.COLLECTIBLES_SHOP_ELEMENT_CLICKED, obj2);
    });
  }, items1);
  const items2 = [sessionId, stringResult];
  const items3 = [filterState, maxLength, tmp5];
  const callback1 = react.useCallback(() => {
    const SEARCH_BAR = hasOwnProperty.SEARCH_BAR;
    const obj = AnalyticsUtilsDefault;
    const obj2 = { collectibles_shop_session_id: sessionId, cta_name: SEARCH_BAR, page_type: "search", tile_type: metroRequire.SEARCH };
    obj.track(AnalyticEvents.COLLECTIBLES_SHOP_ELEMENT_CLICKED, obj2);
    const obj3 = AnalyticsUtilsDefault;
    const obj4 = { collectibles_shop_session_id: sessionId, placeholder_text };
    obj3.track(AnalyticEvents.COLLECTIBLES_SHOP_SEARCH_STARTED, obj4);
  }, items2);
  const items4 = [stackNavigation];
  const callback2 = react.useCallback((nativeEvent) => {
    const str = nativeEvent.nativeEvent.text;
    const trimmed = str.trim();
    const ENTER = metroImportDefault.ENTER;
    const obj = v1;
    closure_3(trimmed, ENTER, obj.v4(), true);
    callback(trimmed);
    filterState(trimmed);
  }, items3);
  const items5 = [filterState, sessionId];
  const callback3 = react.useCallback(() => {
    stackNavigation.goBack();
  }, items4);
  const obj5 = { style: tmp2.container, children: items7 };
  const obj6 = { style: tmp2.topRow, children: items6 };
  const callback4 = react.useCallback(() => {
    if (!ref.current) {
      const SEARCH_BAR_CLEAR = hasOwnProperty.SEARCH_BAR_CLEAR;
      const obj2 = { collectibles_shop_session_id: sessionId, cta_name: SEARCH_BAR_CLEAR, page_type: "search", tile_type: metroRequire.SEARCH };
      const obj = AnalyticsUtilsDefault;
      obj.track(AnalyticEvents.COLLECTIBLES_SHOP_ELEMENT_CLICKED, obj2);
      filterState("");
    }
  }, items5);
  const obj7 = { variant: "tertiary", size: "md", accessibilityLabel: intl2.string(sessionId(filterState[13]).t["13/7kX"]), icon: closure_10(sessionId(filterState[21]).ArrowLargeLeftIcon, { size: "md", color: "redesign-button-tertiary-text" }), onPress: callback3 };
  const IconButton = sessionId(filterState[12]).IconButton;
  intl2 = sessionId(filterState[13]).intl;
  items6 = [closure_10(IconButton, obj7), , ];
  const obj8 = { style: tmp2.searchField, children: closure_10(sessionId(filterState[22]).SearchBar, obj9) };
  obj9 = { ref, size: "md", placeholder: stringResult, accessibilityLabel: stringResult, maxLength, onFocus: callback1, onSubmitEditing: callback2, onClear: callback4 };
  items6[1] = closure_10(c4, obj8);
  items6[2] = closure_10(CollectiblesShopSearchFilterButton, { sessionId });
  items7 = [closure_11(c4, obj6), closure_10(stackNavigation(filterState[23]), {})];
  return closure_11(c4, obj5);
}
let result = size.fileFinishedImporting("modules/collectibles/native/CollectiblesShopSearch.tsx");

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
