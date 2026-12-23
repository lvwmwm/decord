// Module ID: 8908
// Function ID: 8909
// Name: CollectiblesSelectionGridActionSheet
// Dependencies: [32, 19, 8538, 1073, 21, 8909, 7834, 8910, 504, 8521, 5834, 8914, 5908, 8918, 5431, 15284, 15285, 2]
// Exports: CollectiblesSelectionGridActionSheet

// Module 8908 (CollectiblesSelectionGridActionSheet)
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5834 */;
import CollectiblesActionCreators from "CollectiblesActionCreators" /* 8521 */;
import CollectiblesNoneOptionTile from "CollectiblesNoneOptionTile" /* 8914 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import CollectiblesPurchaseStore from "CollectiblesPurchaseStore" /* 8538 */;
import CollectiblesShopConstants from "CollectiblesShopConstants" /* 1073 */;
import Fragment from "Fragment" /* 21 */;
import size from "module_2" /* 2 */;

let c10;
let c9;
let metroImportAll;
let metroImportDefault;
let metroRequire;
function getItemKey(skuId) {
  return skuId.skuId;
}
({ CollectiblesMobileShopScreen: metroRequire, NONE_ITEM: metroImportDefault, SHOP_ITEM: metroImportAll } = CollectiblesShopConstants);
({ jsx: c9, jsxs: c10 } = Fragment);
let result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/CollectiblesSelectionGridActionSheet.tsx");

export function CollectiblesSelectionGridActionSheet(sections) {
  let CollectiblesSelectionBottomSheet;
  let _undefined;
  let analyticsLocations;
  let analyticsSource;
  let c13;
  let callback;
  let guildId;
  let items7;
  let num;
  let obj6;
  let title;
  let tmp17;
  let tmp19;
  let tmp20Result;
  let tmp20Result2;
  let tmp28;
  let tmp32;
  ({ title, guildId } = sections);
  ({ analyticsLocations, analyticsSource } = sections);
  sections = sections.sections;
  const selectedSkuId = sections.selectedSkuId;
  const onSelect = sections.onSelect;
  const onApply = sections.onApply;
  const onClose = sections.onClose;
  const OptionComponent = sections.OptionComponent;
  let analyticsLocations2;
  let first;
  let closure_10;
  getItemKey = undefined;
  let callback3;
  c13 = undefined;
  let tmp = guildId;
  let tmp2 = sections;
  const user = sections.user;
  let obj = guildId(sections[5]);
  const bottomSheetRef = obj.useBottomSheetRef().bottomSheetRef;
  const tmp3 = analyticsSource;
  const tmp4 = analyticsSource(sections[6]);
  if (analyticsLocations == null) {
    analyticsLocations = [];
  }
  analyticsLocations2 = tmp4(analyticsLocations, analyticsSource).analyticsLocations;
  const tmpResult = tmp(tmp2[7]);
  const getOrFetchCollectiblesCategoriesAndPurchases = tmpResult.useGetOrFetchCollectiblesCategoriesAndPurchases();
  let items = [onApply];
  const items1 = [sections];
  const tmpResult3 = tmp(tmp2[8]);
  const stateFromStores = tmpResult3.useStateFromStores(items, () => onApply.isFetching);
  const memo = onSelect.useMemo(() => sections.map((items) => {
    const obj = { items: items.filter((skuId) => skuId.skuId !== skuId.skuId) };
    const merged = Object.assign(items);
    items = items.items;
    return obj;
  }), items1);
  const tmp8 = selectedSkuId(onSelect.useState(undefined), 2);
  first = tmp8[0];
  closure_10 = tmp8[1];
  const items2 = [first, selectedSkuId, onSelect];
  getItemKey = onSelect.useCallback((arg0) => {
    if (undefined === first) {
      let tmp2 = selectedSkuId;
      const tmp = closure_10;
      if (selectedSkuId == null) {
        tmp2 = null;
      }
      tmp(tmp2);
    }
    onSelect(arg0);
  }, items2);
  const items3 = [onApply];
  const items4 = [onClose, analyticsLocations2, analyticsSource];
  const callback1 = onSelect.useCallback((arg0) => {
    closure_10(undefined);
    onApply(arg0);
  }, items3);
  const items5 = [getItemKey];
  const callback2 = onSelect.useCallback(() => {
    if (onClose != null) {
      tmp();
    }
    const obj = CollectiblesActionCreators;
    const obj2 = { analyticsLocations: analyticsLocations2, analyticsSource, screen: metroRequire.FEATURED_PAGE };
    const result = obj.openCollectiblesShopMobile(obj2);
    const obj3 = ActionSheetActionCreatorsDefault;
    obj3.hideActionSheet();
  }, items4);
  callback3 = onSelect.useCallback(() => callback(null), items5);
  const items6 = [OptionComponent, selectedSkuId, getItemKey, callback3, guildId];
  const callback4 = onSelect.useCallback((skuId, size) => {
    let tmp5;
    if (skuId.skuId === metroImportDefault.skuId) {
      const obj2 = { size, isSelected: null == selectedSkuId, onSelect: callback3, isGuildProfile: null != guildId };
      tmp5 = React4(CollectiblesNoneOptionTile.CollectiblesNoneOptionTile, obj2);
    } else {
      const obj = { item: skuId, size, isSelected: skuId.skuId === selectedSkuId, onSelect };
      tmp5 = React4(OptionComponent, obj);
    }
    return tmp5;
  }, items6);
  const tmpResult4 = tmp(tmp2[12]);
  const isScreenReaderEnabled = tmpResult4.useIsScreenReaderEnabled();
  [tmp17, c13] = selectedSkuId(onSelect.useState(0), 2);
  let obj2 = { user, currentSkuId: tmp19, selectedSkuId, onApply: callback1, onClose, analyticsLocations: analyticsLocations2, analyticsSource };
  tmp19 = selectedSkuId;
  selectedSkuId(onSelect.useState(0), 2);
  const callback5 = onSelect.useCallback((nativeEvent) => {
    _undefined(nativeEvent.nativeEvent.layout.height);
  }, []);
  if (undefined !== first) {
    tmp19 = first;
  }
  if (isScreenReaderEnabled) {
    let obj3 = {};
    const EditCollectiblesAccessibleFooterButton = tmp(tmp21).EditCollectiblesAccessibleFooterButton;
    let merged = Object.assign(obj2);
    tmp28 = tmp20;
    tmp20Result = first(EditCollectiblesAccessibleFooterButton, obj3);
  } else {
    const obj4 = { isUserProfileEditingRefresh: true, onLayout: callback5 };
    const tmp3Result = tmp3(tmp2[13]);
    const merged1 = Object.assign(obj2);
    tmp28 = tmp20;
    tmp20Result2 = first(tmp3Result, obj4);
  }
  const ThemeContextProvider = tmp(tmp2[14]).ThemeContextProvider;
  const obj5 = { value: analyticsLocations2, children: tmp32(CollectiblesSelectionBottomSheet, obj6) };
  const AnalyticsLocationProvider = tmp(tmp2[6]).AnalyticsLocationProvider;
  obj6 = { ref: bottomSheetRef, title, onPressShop: callback2, onDismiss: onClose, footer: tmp20Result2, children: items7 };
  CollectiblesSelectionBottomSheet = tmp(tmp2[15]).CollectiblesSelectionBottomSheet;
  const obj7 = { sections: memo, renderOption: callback4, getItemKey, accessibilityLabel: title, selectedSkuId, bottomInset: num, isFetching: stateFromStores };
  num = 0;
  const CollectiblesSelectionGrid = tmp(tmp2[16]).CollectiblesSelectionGrid;
  tmp32 = closure_10;
  if (!isScreenReaderEnabled) {
    num = tmp17;
  }
  const obj8 = { children: tmp28(AnalyticsLocationProvider, obj5) };
  items7 = [tmp28(CollectiblesSelectionGrid, obj7), tmp20Result];
  return tmp28(ThemeContextProvider, obj8);
}
