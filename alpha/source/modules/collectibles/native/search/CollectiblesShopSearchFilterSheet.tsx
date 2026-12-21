// Module ID: 18425
// Function ID: 18426
// Name: CollectiblesShopSearchFilterSheet
// Dependencies: [32, 19, 17, 1073, 21, 1114, 1075, 1076, 1077, 5299, 575, 18421, 18423, 7013, 7016, 6923, 6159, 5841, 5810, 1636, 5836, 5736, 5306, 2606, 7776, 7719, 7063, 5826, 7015, 2]
// Exports: default

// Module 18425 (CollectiblesShopSearchFilterSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import CollectibleSearchItemType from "CollectibleSearchItemType" /* 1075 */;
import CollectibleSearchSortType from "CollectibleSearchSortType" /* 1076 */;
import CollectibleSearchSortDirection from "CollectibleSearchSortDirection" /* 1077 */;
import intl3 from "intl" /* 1114 */;
import _modDef2606 from "module_2606" /* 2606 */;
import shared from "shared" /* 5306 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5736 */;
import components_Button_Button from "components/Button/Button" /* 5841 */;
import ButtonGroup2 from "ButtonGroup" /* 6159 */;
import useFilterState2 from "useFilterState" /* 18421 */;
import CollectiblesShopSearchFilterSheetUtils from "CollectiblesShopSearchFilterSheetUtils" /* 18423 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import CollectiblesShopConstants from "CollectiblesShopConstants" /* 1073 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

let dependencyMap;

let POPULARITY;
let PRICE_ASC;
let PRICE_DESC;
let RECENCY;
let RELEVANCE;
let c9;
let metroImportAll;
let metroImportDefault;
let metroRequire;
function getSortOptionId(sortType) {
  sortType = sortType.sortType;
  const sortDirection = sortType.sortDirection;
  if (CollectibleSearchSortType.CollectibleSearchSortType.RECENCY === sortType) {
    return obj.RECENCY;
  } else if (CollectibleSearchSortType.CollectibleSearchSortType.PRICE === sortType) {
    let PRICE_DESC;
    if (sortDirection === CollectibleSearchSortDirection.CollectibleSearchSortDirection.ASC) {
      PRICE_DESC = obj.PRICE_ASC;
    } else {
      PRICE_DESC = obj.PRICE_DESC;
    }
    return PRICE_DESC;
  } else if (CollectibleSearchSortType.CollectibleSearchSortType.RELEVANCE === sortType) {
    return obj.RELEVANCE;
  } else {
    return obj.POPULARITY;
  }
}
let _slicedToArray = _slicedToArray_mod;
const View = react_native.View;
({ ALL_FILTERS: metroRequire, SORT_OPTIONS: metroImportDefault } = CollectiblesShopConstants);
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let obj = { RELEVANCE: "relevance", RECENCY: "recent", PRICE_ASC: "price-asc", PRICE_DESC: "price-desc", POPULARITY: "popularity" };
let obj2 = { [RELEVANCE]: intl3.t["XoeT/z"], [RECENCY]: intl3.t["51Bhiz"], [PRICE_ASC]: intl3.t.m8RVU2, [PRICE_DESC]: intl3.t.zBwQJO, [POPULARITY]: intl3.t.Y68e5p };
({ RELEVANCE, RECENCY, PRICE_ASC, PRICE_DESC, POPULARITY } = obj);
let obj3 = {};
obj3[CollectibleSearchItemType.CollectibleSearchItemType.AVATAR_DECORATION] = intl3.t.dRZYNE;
obj3[CollectibleSearchItemType.CollectibleSearchItemType.PROFILE_EFFECT] = intl3.t["1cNjtx"];
obj3[CollectibleSearchItemType.CollectibleSearchItemType.NAMEPLATE] = intl3.t.V68Fqz;
obj3[CollectibleSearchItemType.CollectibleSearchItemType.PROFILE_FRAME] = intl3.t.ecTJkR;
obj3[CollectibleSearchItemType.CollectibleSearchItemType.BUNDLE] = intl3.t.FYFpps;
let closure_14 = createStyles.createStyles((paddingBottom, paddingBottom2) => {
  obj = { scrollContent: obj2, footer: { paddingHorizontal: nativeDefault.space.PX_16, paddingBottom: paddingBottom2, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH }, inlineFooter: { paddingBottom: paddingBottom2 } };
  obj2 = { paddingBottom };
  ({ paddingHorizontal: nativeDefault.space.PX_16, paddingBottom: paddingBottom2, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH });
  return obj;
});
function SortSection(analyticsContext) {
  let _undefined;
  let intl;
  let onSetSort;
  let sort;
  let sortDirection;
  let sortType;
  analyticsContext = analyticsContext.analyticsContext;
  onSetSort = undefined;
  dependencyMap = undefined;
  let POPULARITY;
  let tmp = analyticsContext;
  obj = analyticsContext(18421);
  const filterState = obj.useFilterState();
  ({ sort, onSetSort } = filterState);
  const hasRelevanceFiltersResult = filterState.hasRelevanceFilters();
  dependencyMap = hasRelevanceFiltersResult;
  const items = [hasRelevanceFiltersResult];
  const memo = react.useMemo(() => {
    const found = metroImportDefault.filter((sortType) => {
      const tmp = sortType.sortType !== analyticsContext(c2[7]).CollectibleSearchSortType.RELEVANCE || _undefined;
      return tmp;
    });
    return found.map(getSortOptionId);
  }, items);
  ({ sortType, sortDirection } = sort);
  obj3 = react;
  if (analyticsContext(1076).CollectibleSearchSortType.RECENCY === sortType) {
    POPULARITY = obj.RECENCY;
  } else if (tmp(1076).CollectibleSearchSortType.PRICE === sortType) {
    let PRICE_DESC;
    if (sortDirection === tmp(1077).CollectibleSearchSortDirection.ASC) {
      PRICE_DESC = obj.PRICE_ASC;
    } else {
      PRICE_DESC = obj.PRICE_DESC;
    }
    POPULARITY = PRICE_DESC;
  } else if (tmp(1076).CollectibleSearchSortType.RELEVANCE === sortType) {
    POPULARITY = obj.RELEVANCE;
  } else {
    POPULARITY = obj.POPULARITY;
  }
  const items1 = [analyticsContext, onSetSort, POPULARITY];
  const callback = obj3.useCallback((arg0) => {
    let constants;
    let closure_0 = arg0;
    if (arg0 !== POPULARITY) {
      const found = metroImportDefault.find((sortType) => {
        sortType = sortType.sortType;
        const sortDirection = sortType.sortDirection;
        if (analyticsContext(_undefined[7]).CollectibleSearchSortType.RECENCY === sortType) {
          POPULARITY = constants.RECENCY;
        } else if (analyticsContext(_undefined[7]).CollectibleSearchSortType.PRICE === sortType) {
          let PRICE_DESC;
          if (sortDirection === analyticsContext(_undefined[8]).CollectibleSearchSortDirection.ASC) {
            PRICE_DESC = constants.PRICE_ASC;
          } else {
            PRICE_DESC = constants.PRICE_DESC;
          }
          POPULARITY = PRICE_DESC;
        } else if (analyticsContext(_undefined[7]).CollectibleSearchSortType.RELEVANCE === sortType) {
          POPULARITY = constants.RELEVANCE;
        } else {
          POPULARITY = constants.POPULARITY;
        }
        return POPULARITY === closure_0;
      });
      if (null != found) {
        const trackCollectiblesShopSearchFilterAction = CollectiblesShopSearchFilterSheetUtils.trackCollectiblesShopSearchFilterAction;
        const intl = intl3.intl;
        const _HermesInternal = HermesInternal;
        const str = intl.string(obj2[arg0]);
        const result = trackCollectiblesShopSearchFilterAction("sort by " + str.toLowerCase(), analyticsContext);
        onSetSort(found);
      }
    }
  }, items1);
  obj2 = {
    title: intl.string(tmp(1114).t.uaX705),
    hasIcons: false,
    value: POPULARITY,
    onChange: callback,
    children: memo.map((value) => {
      let intl;
      obj = { label: intl.string(obj2[value]), value };
      const TableRadioRow = analyticsContext(_undefined[14]).TableRadioRow;
      intl = analyticsContext(_undefined[5]).intl;
      return closure_1_8(TableRadioRow, obj, value);
    })
  };
  const TableRadioGroup = tmp(7013).TableRadioGroup;
  intl = tmp(1114).intl;
  return closure_8(TableRadioGroup, obj2);
}
function ItemTypeRow(itemType) {
  let itemTypeFilters;
  let onToggleItemType;
  itemType = itemType.itemType;
  const analyticsContext = itemType.analyticsContext;
  onToggleItemType = undefined;
  const tmp = itemType;
  obj = itemType(onToggleItemType[11]);
  const filterState = obj.useFilterState();
  ({ itemTypeFilters, onToggleItemType } = filterState);
  const checked = itemTypeFilters.has(itemType);
  let label = itemType;
  if (null != obj3[itemType]) {
    const intl = tmp(tmp2[5]).intl;
    label = intl.string(tmp5);
  }
  const items = [analyticsContext, checked, itemType, label, onToggleItemType];
  const onPress = label.useCallback(() => {
    const trackCollectiblesShopSearchFilterAction = CollectiblesShopSearchFilterSheetUtils.trackCollectiblesShopSearchFilterAction;
    CollectiblesShopSearchFilterSheetUtils;
    obj = CollectiblesShopSearchFilterSheetUtils;
    const result = trackCollectiblesShopSearchFilterAction(obj.getFilterToggleCtaName("item type " + label.toLowerCase(), checked), analyticsContext);
    onToggleItemType(itemType);
  }, items);
  return closure_8(tmp(onToggleItemType[15]).TableCheckboxRow, { label, checked, onPress });
}
function FooterButtons(arg0) {
  let intl;
  let intl2;
  let items;
  let onDone;
  let onReset;
  ({ onDone, onReset } = arg0);
  obj = { direction: "vertical", children: items };
  const ButtonGroup = ButtonGroup2.ButtonGroup;
  obj2 = { size: "lg", grow: true, text: intl.string(intl3.t.i4jeWR), onPress: onDone };
  const Button = components_Button_Button.Button;
  intl = intl3.intl;
  items = [metroImportAll(Button, obj2), ];
  obj3 = { size: "lg", grow: true, variant: "secondary", text: intl2.string(intl3.t.jwH6KZ), onPress: onReset };
  const Button2 = components_Button_Button.Button;
  intl2 = intl3.intl;
  items[1] = metroImportAll(Button2, obj3);
  return React4(ButtonGroup, obj);
}
let result = size.fileFinishedImporting("modules/collectibles/native/search/CollectiblesShopSearchFilterSheet.tsx");

export default function _default(analyticsContext) {
  let BottomSheetScrollView;
  let closure_3;
  let intl2;
  let items2;
  let items3;
  let obj11;
  let obj6;
  let obj7;
  let tmp14Result;
  let tmp18;
  analyticsContext = analyticsContext.analyticsContext;
  const onClose = analyticsContext.onClose;
  let filterState;
  _slicedToArray = undefined;
  const tmp = analyticsContext;
  obj = analyticsContext(filterState[11]);
  filterState = obj.useFilterState((resetWithSearchQuery) => resetWithSearchQuery.resetWithSearchQuery);
  obj2 = analyticsContext(filterState[18]);
  const isScreenReaderEnabled = obj2.useIsScreenReaderEnabled();
  const bottom = onClose(filterState[19])().bottom;
  const tmp6 = _slicedToArray(react.useState(0), 2);
  _slicedToArray = tmp6[1];
  let num = 0;
  const tmp5 = onClose;
  const tmp7 = closure_14;
  if (!isScreenReaderEnabled) {
    num = tmp6[0];
  }
  const tmp7Result = tmp7(num, bottom);
  const tmpResult = tmp(filterState[20]);
  const unmountEffect = tmpResult.useUnmountEffect(() => {
    if (onClose != null) {
      tmp();
    }
  });
  const items = [analyticsContext];
  const callback = obj3.useCallback((nativeEvent) => {
    closure_3(nativeEvent.nativeEvent.layout.height);
  }, []);
  const callback1 = obj3.useCallback(() => {
    obj = CollectiblesShopSearchFilterSheetUtils;
    const result = obj.trackCollectiblesShopSearchFilterAction(CollectiblesShopSearchFilterSheetUtils.CollectiblesShopSearchFilterCtaName.DONE, analyticsContext);
    obj2 = ActionSheetActionCreatorsDefault;
    obj2.hideActionSheet(CollectiblesShopSearchFilterSheetUtils.COLLECTIBLES_SHOP_SEARCH_FILTER_SHEET_KEY);
  }, items);
  const items1 = [analyticsContext, filterState];
  const callback2 = obj3.useCallback(() => {
    obj = CollectiblesShopSearchFilterSheetUtils;
    const result = obj.trackCollectiblesShopSearchFilterAction(CollectiblesShopSearchFilterSheetUtils.CollectiblesShopSearchFilterCtaName.RESET, analyticsContext);
    const useFilterState = useFilterState2.useFilterState;
    filterState(useFilterState.getState().searchQuery);
    const AccessibilityAnnouncer = shared.AccessibilityAnnouncer;
    const announce = AccessibilityAnnouncer.announce;
    const intl = intl3.intl;
    announce(intl.string(_modDef2606.x4qjXg));
  }, items1);
  let intl = tmp(tmp2[5]).intl;
  const stringResult = intl.string(tmp(filterState[5]).t.UdhTtk);
  const obj4 = { scrollable: true, startExpanded: true, header: closure_8(tmp(filterState[25]).BottomSheetTitleHeader, { title: stringResult }), dismissAccessibilityLabel: stringResult, footer: tmp14Result, children: tmp18(BottomSheetScrollView, obj7) };
  const ActionSheet = tmp(tmp2[24]).ActionSheet;
  tmp14Result = null;
  if (!isScreenReaderEnabled) {
    const obj5 = { style: tmp7Result.footer, onLayout: callback, children: closure_8(FooterButtons, obj6) };
    obj6 = { onDone: callback1, onReset: callback2 };
    tmp14Result = tmp14(View, obj5);
  }
  obj7 = { contentContainerStyle: tmp7Result.scrollContent, children: items3 };
  BottomSheetScrollView = tmp(tmp2[26]).BottomSheetScrollView;
  const obj8 = { spacing: tmp5(filterState[10]).space.PX_24, children: items2 };
  const Stack = tmp(tmp2[27]).Stack;
  items2 = [closure_8(SortSection, { analyticsContext }), ];
  const obj9 = {
    title: intl2.string(tmp(filterState[5]).t.aDZysP),
    hasIcons: false,
    children: closure_6.map((itemType) => {
      obj = { itemType, analyticsContext };
      return metroImportAll(ItemTypeRow, obj, itemType);
    })
  };
  const TableRowGroup = tmp(tmp2[28]).TableRowGroup;
  intl2 = tmp(tmp2[5]).intl;
  items2[1] = closure_8(TableRowGroup, obj9);
  items3 = [closure_9(Stack, obj8), ];
  let tmp14Result2 = null;
  tmp18 = closure_9;
  if (isScreenReaderEnabled) {
    const obj10 = { style: tmp7Result.inlineFooter, children: closure_8(FooterButtons, obj11) };
    obj11 = { onDone: callback1, onReset: callback2 };
    tmp14Result2 = tmp14(View, obj10);
  }
  items3[1] = tmp14Result2;
  return closure_8(ActionSheet, obj4);
};
