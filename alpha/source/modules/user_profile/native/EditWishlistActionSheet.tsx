// Module ID: 16281
// Function ID: 16282
// Name: EditWishlistActionSheet
// Dependencies: [5, 32, 19, 17, 5300, 8870, 8871, 1391, 7925, 8863, 7721, 21, 5299, 575, 1661, 5853, 1114, 504, 1636, 7734, 7761, 16100, 16251, 16184, 8877, 8978, 5308, 6018, 14187, 7091, 6928, 8173, 8859, 5827, 15267, 13883, 7063, 7015, 7779, 6043, 2]
// Exports: default

// Module 16281 (EditWishlistActionSheet)
import nativeDefault from "native" /* 575 */;
import intl5 from "intl" /* 1114 */;
import _mod1661 from "module_1661" /* 1661 */;
import timing_timing from "timing/timing" /* 5853 */;
import DragHandle from "DragHandle" /* 6928 */;
import LegacyBaseButton from "LegacyBaseButton" /* 7091 */;
import ActionSheetConstants from "ActionSheetConstants" /* 7721 */;
import Constants from "Constants" /* 8863 */;
import WishlistRecord from "WishlistRecord" /* 8871 */;
import WishlistActionCreatorsDefault from "WishlistActionCreators" /* 8877 */;
import UserProfileAnalyticsUtils from "UserProfileAnalyticsUtils" /* 8978 */;
import WishlistItemCardDefault from "WishlistItemCard" /* 14187 */;
import WishlistUtils from "WishlistUtils" /* 16184 */;
import WishlistVisibility2 from "WishlistVisibility" /* 16251 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5300 */;
import WishlistStore from "WishlistStore" /* 8870 */;
import UserStore from "UserStore" /* 1391 */;
import UserProfileStore from "UserProfileStore" /* 7925 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

let c2, c4, map;

let closure_15;
let closure_16;
let closure_17;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let rect;
let tmp5;
let tmp6;
function getMovedAnnouncement(from, to) {
  const intl = intl5.intl;
  const obj = { from, to };
  return intl.formatToPlainString(intl5.t["1EcOrf"], obj);
}
let _asyncToGenerator = _asyncToGenerator_mod;
let _slicedToArray = _slicedToArray_mod;
({ ActivityIndicator: metroRequire, View: metroImportDefault } = react_native);
const getWishlistProductLines = WishlistRecord.getWishlistProductLines;
let closure_13 = Constants.TrackUserProfileWishlistActions;
const ACTION_SHEET_MAX_WIDTH = ActionSheetConstants.ACTION_SHEET_MAX_WIDTH;
({ jsx: closure_15, Fragment: closure_16, jsxs: closure_17 } = Fragment);
const remove = "remove";
let createStyles = createStyles_mod;
let obj = { container: obj2, loadingContainer: obj3, toggleRow: obj4, reorderDescription: obj5, reorderGrid: { alignSelf: "center" }, dragHandle: obj6, reorderRemoveButton: obj7, itemsContainer: { alignSelf: "center", flexDirection: "row", flexWrap: "wrap", gap: 16 }, itemWrapper: { position: "relative" }, deleteButton: rect };
obj2 = { flex: 1, paddingHorizontal: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { flex: 1, justifyContent: "center", alignItems: "center", paddingTop: nativeDefault.space.PX_48 };
obj4 = { marginBottom: nativeDefault.space.PX_16 };
obj5 = { marginBottom: nativeDefault.space.PX_12 };
obj6 = { position: "absolute", top: nativeDefault.space.PX_8, start: 0 };
obj7 = { position: "absolute", top: nativeDefault.space.PX_8, end: nativeDefault.space.PX_8 };
rect = { position: "absolute", top: nativeDefault.space.PX_8, right: nativeDefault.space.PX_8, zIndex: 1 };
let closure_19 = createStyles(obj);
const LinearTransition = _mod1661.LinearTransition;
const springifyResult = LinearTransition.springify();
const massResult = springifyResult.mass(0.8);
const dampingResult = massResult.damping(100);
let closure_20 = dampingResult.stiffness(300);
let items = [{ code: "(function exitingAnimation_EditWishlistActionSheetTsx1(_values){let[withTiming]=this.__closure;return{animations:{opacity:withTiming(0,{duration:150}),transform:[{scale:withTiming(0.8,{duration:150})}]},initialValues:{opacity:1,transform:[{scale:1}]}};})" }, timing_timing.withTiming];
let c0;
[tmp5, tmp6] = items;
function exitingAnimation() {
  let items;
  let items1;
  let obj2;
  let obj4;
  const obj = { animations: obj2, initialValues: obj4 };
  obj2 = { opacity: _undefined(0, { duration: 150 }), transform: items };
  items = [{ scale: _undefined(0.8, { duration: 150 }) }];
  obj4 = { opacity: 1, transform: items1 };
  items1 = [{ scale: 1 }];
  ({ scale: _undefined(0.8, { duration: 150 }) });
  return obj;
}
let items1 = [tmp6];
exitingAnimation.__closure = items1;
exitingAnimation.__workletHash = 599132794769;
exitingAnimation.__initData = tmp5;
let result = size.fileFinishedImporting("modules/user_profile/native/EditWishlistActionSheet.tsx");

export default function EditWishlistActionSheet(wishlistId) {
  let TableRowGroup;
  let TableSwitchRow;
  let analyticsLocations;
  let closure_10;
  let closure_3;
  let closure_4;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let isUserProfileEditingRefresh;
  let items16;
  let items17;
  let items18;
  let name;
  let obj10;
  let obj11;
  let obj17;
  let tmp26Result;
  let tmp8;
  let value;
  wishlistId = wishlistId.wishlistId;
  const analyticsContext = wishlistId.analyticsContext;
  ({ analyticsLocations, isUserProfileEditingRefresh } = wishlistId);
  if (isUserProfileEditingRefresh === undefined) {
    isUserProfileEditingRefresh = false;
  }
  let analyticsLocations2;
  let cardWidth;
  let stateFromStores;
  let stateFromStores2;
  value = undefined;
  closure_10 = undefined;
  let memo;
  let memo2;
  let callback1;
  let tmp = closure_19();
  _asyncToGenerator = tmp;
  let tmp2 = wishlistId;
  let tmp3 = isUserProfileEditingRefresh;
  let obj = wishlistId(isUserProfileEditingRefresh[17]);
  let items = [stateFromStores2];
  _slicedToArray = obj.useStateFromStores(items, () => stateFromStores2.useReducedMotion);
  const tmp4 = analyticsContext;
  const bottom = analyticsContext(isUserProfileEditingRefresh[18])().bottom;
  let obj2 = wishlistId(isUserProfileEditingRefresh[14]);
  const animatedRef = obj2.useAnimatedRef();
  const tmp6 = analyticsContext(isUserProfileEditingRefresh[19]);
  if (analyticsLocations == null) {
    analyticsLocations = [];
  }
  analyticsLocations2 = tmp6(analyticsLocations, tmp4(tmp3[20]).USER_PROFILE_EDIT_WISHLIST_ACTION_SHEET).analyticsLocations;
  let obj3 = { maxWidth: ACTION_SHEET_MAX_WIDTH };
  let tmp7 = tmp4(tmp3[21])(obj3);
  cardWidth = tmp7.cardWidth;
  const rowWidth = tmp7.rowWidth;
  const columns = tmp7.columns;
  if (null != rowWidth) {
    let obj4 = { width: rowWidth };
    tmp8 = obj4;
  }
  const items1 = [value];
  const tmp2Result = tmp2(tmp3[17]);
  stateFromStores = tmp2Result.useStateFromStores(items1, () => WishlistStore.getWishlist(wishlistId));
  let items2 = [value];
  const tmp2Result3 = tmp2(tmp3[17]);
  const stateFromStores1 = tmp2Result3.useStateFromStores(items2, () => WishlistStore.isFetching(wishlistId));
  const items3 = [memo, memo2];
  const tmp2Result4 = tmp2(tmp3[17]);
  stateFromStores2 = tmp2Result4.useStateFromStores(items3, () => {
    const currentUser = UserStore.getCurrentUser();
    let wishlistSettings = null;
    if (null != currentUser) {
      wishlistSettings = UserProfileStore.getWishlistSettings(currentUser.id, wishlistId);
    }
    return wishlistSettings;
  });
  [value, closure_10] = analyticsLocations2.useState(true);
  let visibility;
  const useEffect = analyticsLocations2.useEffect;
  if (stateFromStores2 != null) {
    visibility = stateFromStores2.visibility;
  }
  const items4 = [visibility];
  const effect = useEffect(() => {
    let visibility;
    if (stateFromStores2 != null) {
      visibility = tmp.visibility;
    }
    if (null != visibility) {
      closure_10(stateFromStores2.visibility === WishlistVisibility2.WishlistVisibility.PUBLIC);
    }
  }, items4);
  const items5 = [stateFromStores];
  memo = obj8.useMemo(() => {
    let found;
    if (stateFromStores != null) {
      const items = stateFromStores.items;
      found = items.filter((item) => {
        const obj = wishlistId(isUserProfileEditingRefresh[23]);
        return obj.isEligibleWishlistItemOnMobile(item, { isWishlistOwner: true });
      });
    }
    if (found == null) {
      found = [];
    }
    return found;
  }, items5);
  const items6 = [memo];
  const items7 = [memo];
  const memo1 = obj8.useMemo(() => {
    const found = memo.filter((sku) => null != sku.sku);
    return found.map((skuId) => skuId.skuId);
  }, items6);
  memo2 = obj8.useMemo(() => {
    map = new Map(memo.map((skuId) => {
      const items = [skuId.skuId, skuId];
      return items;
    }));
    return map;
  }, items7);
  const items8 = [wishlistId, value, stateFromStores, analyticsContext, analyticsLocations2];
  const callback = obj8.useCallback(() => {
    let tmp9;
    const WishlistVisibility = WishlistVisibility2.WishlistVisibility;
    const tmp2 = first ? WishlistVisibility.PRIVATE : WishlistVisibility.PUBLIC;
    closure_10(!first);
    const obj = WishlistActionCreatorsDefault;
    const result = obj.updateWishlistVisibility(wishlistId, tmp2);
    const obj2 = { analyticsLocations: analyticsLocations2, wishlistId, action: first ? callback1.WISHLIST_TOGGLE_PRIVATE : callback1.WISHLIST_TOGGLE_PUBLIC, productLines: tmp9 };
    const trackUserProfileWishlistAction = UserProfileAnalyticsUtils.trackUserProfileWishlistAction;
    UserProfileAnalyticsUtils;
    const merged = Object.assign(analyticsContext);
    tmp9 = undefined;
    if (null != stateFromStores) {
      tmp9 = getWishlistProductLines(tmp8);
    }
    const result1 = trackUserProfileWishlistAction(obj2);
  }, items8);
  const useCallback = analyticsLocations2.useCallback;
  let closure_0 = _asyncToGenerator(async (arg0, value) => {
    let intl2;
    let obj3;
    closure_0 = arg0;
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: "+95" };
      }
    } else {
      let c3;
      try {
        c4 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let closure_1 = tmp;
            c3 = 1;
            c2 = 2;
            c4 = 1;
            const obj5 = { value: obj3.removeSkuFromWishlist(closure_0, closure_0, analyticsLocations2), done: false };
            obj3 = analyticsContext(isUserProfileEditingRefresh[24]);
            return obj5;
          }
        } else {
          if (1 === tmp4) {
            c3 = 0;
            const obj6 = { text: intl2.string(closure_0(isUserProfileEditingRefresh[16]).t["rTU7/z"]) };
            const open = analyticsContext(isUserProfileEditingRefresh[27]).open;
            const tmp15 = analyticsContext(isUserProfileEditingRefresh[27]);
            intl2 = closure_0(isUserProfileEditingRefresh[16]).intl;
            open("WISHLIST_REMOVE_ITEM_ERROR", obj6);
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c4 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            const tmp32 = c2;
            if (tmp32) {
              const AccessibilityAnnouncer = closure_0(isUserProfileEditingRefresh[26]).AccessibilityAnnouncer;
              const announce = AccessibilityAnnouncer.announce;
              const intl = closure_0(isUserProfileEditingRefresh[16]).intl;
              announce(intl.string(closure_0(isUserProfileEditingRefresh[16]).t.DSXOiP));
            }
            c3 = 0;
          }
          c4 = 3;
          return { value: "JSON", done: "+95" };
        }
      } catch (tmp26) {
        if (0 === c3) {
          c4 = 3;
          throw tmp26;
        } else {
          c2 = 1;
        }
      }
    }
  });
  const items9 = [wishlistId, analyticsLocations2, isUserProfileEditingRefresh];
  callback1 = useCallback(function() {
    return closure_0(...arguments);
  }, items9);
  const items10 = [wishlistId, analyticsLocations2];
  const items11 = [memo2];
  const callback2 = obj8.useCallback((arg0, id) => {
    let newWishlistData;
    let nextSkuId;
    let previousSkuId;
    id = id.id;
    const toIndex = id.toIndex;
    let closure_1;
    const fromIndex = id.fromIndex;
    const wishlist = WishlistStore.getWishlist(wishlistId);
    const tmp = wishlistId;
    if (null == wishlist) {
      return false;
    } else {
      let tmp3;
      if (toIndex > fromIndex) {
        tmp3 = arg0[toIndex - 1];
      } else {
        tmp3 = arg0[toIndex + 1];
      }
      closure_1 = tmp3;
      const items = wishlist.items;
      const findIndexResult = items.findIndex((skuId) => skuId.skuId === id);
      const items2 = wishlist.items;
      const findIndexResult1 = items2.findIndex((skuId) => skuId.skuId === closure_1);
      if (findIndexResult >= 0) {
        if (findIndexResult1 >= 0) {
          const obj = WishlistUtils;
          const reorderedWishlistData = obj.buildReorderedWishlistData(wishlist, wishlist.items, findIndexResult, findIndexResult1);
          ({ newWishlistData, previousSkuId, nextSkuId } = reorderedWishlistData);
          const obj3 = { previousSkuId, nextSkuId, newWishlistData, analyticsLocations: analyticsLocations2 };
          const obj2 = WishlistActionCreatorsDefault;
          obj2.reorderWishlistItem(tmp, id, obj3);
          return true;
        }
      }
      return false;
    }
  }, items10);
  const callback3 = obj8.useCallback((arg0) => {
    value = memo2.get(arg0);
    let str = "";
    if (null != value) {
      const obj = WishlistUtils;
      str = obj.getWishlistItemAccessibilityLabel(value);
    }
    return str;
  }, items11);
  const items12 = [callback1];
  const memo3 = obj8.useMemo(() => {
    let intl;
    const obj = { name, label: intl.string(wishlistId(isUserProfileEditingRefresh[16]).t.yr9TTf) };
    intl = wishlistId(isUserProfileEditingRefresh[16]).intl;
    const items = [obj];
    return items;
  }, []);
  const items13 = [memo2, cardWidth, tmp];
  const callback4 = obj8.useCallback((arg0, arg1) => {
    if (arg1 === remove) {
      callback1(arg0);
    }
  }, items12);
  const items14 = [memo2, tmp, callback1];
  const callback5 = obj8.useCallback((arg0, gesture) => {
    let items;
    let obj5;
    let obj9;
    value = memo2.get(arg0);
    let sku;
    if (value != null) {
      sku = value.sku;
    }
    let tmp3 = null;
    if (null != sku) {
      tmp3 = null;
      if (null != cardWidth) {
        const obj = { children: items };
        ({ sku: obj2.sku, isOwned: obj2.isOwned } = value);
        const obj3 = { sku: null, isOwned: null, size: tmp4, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST, accessibilityHidden: true };
        const tmp11 = WishlistItemCardDefault;
        items = [closure_15(tmp11, obj3), ];
        const obj4 = { gesture, children: closure_15(metroImportDefault, obj5) };
        obj5 = { style: closure_3.dragHandle, children: closure_15(DragHandle.DragHandle, obj9) };
        const GestureDetector = LegacyBaseButton.GestureDetector;
        obj9 = { variant: "overlay", size: "sm", borderRadius: { topStart: 0, bottomStart: 0 } };
        items[1] = closure_15(GestureDetector, obj4);
        tmp3 = authStore4(authStore3, obj);
      }
    }
    return tmp3;
  }, items13);
  const tmp26 = closure_15;
  const callback6 = obj8.useCallback((arg0) => {
    let HeartIcon;
    let IconButton;
    let obj2;
    let obj3;
    let obj4;
    let closure_0 = arg0;
    value = memo2.get(arg0);
    let tmp2 = null;
    if (null != value) {
      const obj = { style: closure_3.reorderRemoveButton, children: closure_1_15(IconButton, obj2) };
      obj2 = {
        variant: "secondary-overlay",
        size: "sm",
        icon: closure_1_15(HeartIcon, obj3),
        onPress() {
            return callback1(closure_0);
          },
        accessibilityLabel: obj4.getRemoveFromWishlistAccessibilityLabel(value)
      };
      IconButton = wishlistId(isUserProfileEditingRefresh[31]).IconButton;
      obj3 = { size: "sm", color: analyticsContext(isUserProfileEditingRefresh[13]).colors.ICON_FEEDBACK_CRITICAL };
      HeartIcon = wishlistId(isUserProfileEditingRefresh[32]).HeartIcon;
      obj4 = wishlistId(isUserProfileEditingRefresh[23]);
      tmp2 = closure_1_15(stateFromStores, obj);
    }
    return tmp2;
  }, items14);
  let obj5 = { scrollable: true, startExpanded: true, title: intl.string(tmp2(tmp3[16]).t["OEgx/4"]), children: null };
  const tmp4Result = tmp4(tmp3[35]);
  intl = tmp2(tmp3[16]).intl;
  let obj6 = { ref: animatedRef, contentContainerStyle: { paddingBottom: bottom }, children: null };
  const obj7 = { style: tmp.container, children: null };
  let obj9 = { style: tmp.toggleRow, children: closure_15(TableRowGroup, obj10) };
  const BottomSheetScrollView = tmp2(tmp3[36]).BottomSheetScrollView;
  obj10 = { hasIcons: false, children: closure_15(TableSwitchRow, obj11) };
  TableRowGroup = tmp2(tmp3[37]).TableRowGroup;
  obj11 = { label: intl2.string(tmp2(tmp3[16]).t.b2nFyA), subLabel: intl3.string(tmp2(tmp3[16]).t.dw58pE), value, onValueChange: callback };
  TableSwitchRow = tmp2(tmp3[38]).TableSwitchRow;
  intl2 = tmp2(tmp3[16]).intl;
  intl3 = tmp2(tmp3[16]).intl;
  const items15 = [closure_15(stateFromStores, obj9), ];
  if (stateFromStores1) {
    if (null == stateFromStores) {
      const obj12 = { style: tmp.loadingContainer, children: tmp26(cardWidth, {}) };
      tmp26Result = tmp26(tmp29, obj12);
    }
    items15[1] = tmp26Result;
    obj7.children = items15;
    obj6.children = closure_17(stateFromStores, obj7);
    obj5.children = tmp26(BottomSheetScrollView, obj6);
    return tmp26(tmp4Result, obj5);
  }
  tmp26Result = null;
  if (0 !== memo.length) {
    if (isUserProfileEditingRefresh) {
      if (null != cardWidth) {
        let tmp26Result1;
        if (null != rowWidth) {
          let tmp32 = closure_16;
          const obj13 = { children: items16 };
          const obj14 = { variant: "body-sm/medium", color: "text-subtle", style: tmp.reorderDescription, children: intl4.string(tmp2(tmp3[16]).t["S7X7/T"]) };
          const Text = tmp2(tmp3[33]).Text;
          intl4 = tmp2(tmp3[16]).intl;
          items16 = [tmp26(Text, obj14), ];
          const obj15 = { style: items17, children: tmp26(tmp4(tmp3[34]), obj17) };
          items17 = [tmp.reorderGrid, ];
          const obj16 = { width: rowWidth };
          items17[1] = obj16;
          obj17 = { ids: memo1, columns, itemWidth: cardWidth, itemHeight: cardWidth, gap: 16, scrollRef: animatedRef, getItemAccessibilityLabel: callback3, getMovedAnnouncement, onCommitOrder: callback2, renderItem: callback5, renderOverlay: callback6, extraAccessibilityActions: memo3, onExtraAccessibilityAction: callback4 };
          items16[1] = tmp26(stateFromStores, obj15);
          tmp26Result1 = tmp28(closure_16, obj13);
        }
        tmp26Result = tmp26Result1;
      }
    }
    const obj18 = {
      style: items18,
      children: memo.map((sku) => {
          let IconButton;
          let TrashIcon;
          let items;
          let obj5;
          let obj6;
          let tmp13Result;
          let tmp7;
          let tmp8;
          let tmp = null;
          if (null != sku.sku) {
            const obj = { style: closure_3.itemWrapper, exiting: tmp7, layout: tmp8, children: items };
            tmp7 = undefined;
            const View = analyticsContext(isUserProfileEditingRefresh[14]).View;
            const tmp2 = closure_1_17;
            const tmp5 = closure_3;
            if (!closure_4) {
              tmp7 = exitingAnimation;
            }
            tmp8 = undefined;
            if (!closure_4) {
              tmp8 = closure_1_20;
            }
            ({ sku: obj2.sku, isOwned: obj2.isOwned } = sku);
            const obj3 = { sku: null, isOwned: null, size: cardWidth, backgroundColor: analyticsContext(isUserProfileEditingRefresh[13]).colors.BACKGROUND_SURFACE_HIGHEST, accessibilityHidden: true };
            const tmp3Result = analyticsContext(isUserProfileEditingRefresh[28]);
            items = [closure_1_15(tmp3Result, obj3), ];
            let str = "primary-overlay";
            const obj4 = { style: tmp5.deleteButton, children: closure_1_15(IconButton, obj5) };
            IconButton = wishlistId(tmp4[31]).IconButton;
            const tmp12 = stateFromStores;
            if (isUserProfileEditingRefresh) {
              str = "secondary-overlay";
            }
            obj5 = {
              variant: str,
              size: "sm",
              icon: closure_1_15(TrashIcon, obj6),
              onPress() {
                  return callback1(sku.skuId);
                },
              accessibilityLabel: tmp13Result.getRemoveFromWishlistAccessibilityLabel(sku)
            };
            if (isUserProfileEditingRefresh) {
              TrashIcon = tmp13(tmp4[32]).HeartIcon;
            } else {
              TrashIcon = tmp13(tmp4[39]).TrashIcon;
            }
            obj6 = { size: "sm", color: analyticsContext(isUserProfileEditingRefresh[13]).colors.ICON_FEEDBACK_CRITICAL };
            tmp13Result = wishlistId(isUserProfileEditingRefresh[23]);
            items[1] = closure_1_15(tmp12, obj4);
            tmp = tmp2(View, obj, sku.skuId);
          }
          return tmp;
        })
    };
    items18 = [tmp.itemsContainer, tmp8];
    tmp26Result1 = tmp26(tmp29, obj18);
  }
};
