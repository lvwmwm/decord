// Module ID: 15938
// Function ID: 15939
// Name: EditWishlistActionSheet
// Dependencies: [5, 32, 19, 17, 5243, 8792, 8793, 1389, 7847, 8785, 7653, 21, 5242, 575, 1659, 5788, 504, 1634, 7666, 7693, 15757, 15908, 15841, 8799, 8900, 5953, 1113, 13620, 6995, 6947, 7711, 13954, 8100, 8781, 5978, 2]
// Exports: default

// Module 15938 (EditWishlistActionSheet)
import nativeDefault from "native" /* 575 */;
import _mod1659 from "module_1659" /* 1659 */;
import timing_timing from "timing/timing" /* 5788 */;
import ActionSheetConstants from "ActionSheetConstants" /* 7653 */;
import Constants from "Constants" /* 8785 */;
import WishlistRecord from "WishlistRecord" /* 8793 */;
import WishlistActionCreatorsDefault from "WishlistActionCreators" /* 8799 */;
import UserProfileAnalyticsUtils from "UserProfileAnalyticsUtils" /* 8900 */;
import WishlistVisibility2 from "WishlistVisibility" /* 15908 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5243 */;
import WishlistStore from "WishlistStore" /* 8792 */;
import UserStore from "UserStore" /* 1389 */;
import UserProfileStore from "UserProfileStore" /* 7847 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let c2, c4;

let closure_15;
let closure_16;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
let rect;
let tmp5;
let tmp6;
let _asyncToGenerator = _asyncToGenerator_mod;
let _slicedToArray = _slicedToArray_mod;
({ ActivityIndicator: metroRequire, View: metroImportDefault } = react_native);
const getWishlistProductLines = WishlistRecord.getWishlistProductLines;
let closure_13 = Constants.TrackUserProfileWishlistActions;
const ACTION_SHEET_MAX_WIDTH = ActionSheetConstants.ACTION_SHEET_MAX_WIDTH;
({ jsx: closure_15, jsxs: closure_16 } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: obj2, loadingContainer: obj3, toggleRow: obj4, itemsContainer: { alignSelf: "center", flexDirection: "row", flexWrap: "wrap", gap: 16 }, itemWrapper: { position: "relative" }, deleteButton: rect };
obj2 = { flex: 1, paddingHorizontal: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { flex: 1, justifyContent: "center", alignItems: "center", paddingTop: nativeDefault.space.PX_48 };
obj4 = { marginBottom: nativeDefault.space.PX_16 };
rect = { position: "absolute", top: nativeDefault.space.PX_8, right: nativeDefault.space.PX_8, zIndex: 1 };
let closure_17 = createStyles(obj);
const LinearTransition = _mod1659.LinearTransition;
const springifyResult = LinearTransition.springify();
const massResult = springifyResult.mass(0.8);
const dampingResult = massResult.damping(100);
let closure_18 = dampingResult.stiffness(300);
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
  let c6;
  let closure_10;
  let closure_4;
  let constants;
  let intl;
  let intl2;
  let intl3;
  let isUserProfileEditingRefresh;
  let itemWrapper;
  let items9;
  let obj10;
  let obj9;
  let rowWidth;
  let tmp16Result;
  let tmp7;
  let value;
  wishlistId = wishlistId.wishlistId;
  const analyticsContext = wishlistId.analyticsContext;
  ({ analyticsLocations, isUserProfileEditingRefresh } = wishlistId);
  if (isUserProfileEditingRefresh === undefined) {
    isUserProfileEditingRefresh = false;
  }
  let analyticsLocations2;
  c6 = undefined;
  let stateFromStores;
  let stateFromStores2;
  value = undefined;
  closure_10 = undefined;
  let closure_11;
  let tmp = closure_17();
  _asyncToGenerator = tmp;
  let tmp2 = wishlistId;
  const tmp3 = isUserProfileEditingRefresh;
  let obj = wishlistId(isUserProfileEditingRefresh[16]);
  let items = [stateFromStores2];
  _slicedToArray = obj.useStateFromStores(items, () => stateFromStores2.useReducedMotion);
  const tmp4 = analyticsContext;
  const bottom = analyticsContext(isUserProfileEditingRefresh[17])().bottom;
  let tmp5 = analyticsContext(isUserProfileEditingRefresh[18]);
  if (analyticsLocations == null) {
    analyticsLocations = [];
  }
  analyticsLocations2 = tmp5(analyticsLocations, tmp4(tmp3[19]).USER_PROFILE_EDIT_WISHLIST_ACTION_SHEET).analyticsLocations;
  let obj2 = { maxWidth: ACTION_SHEET_MAX_WIDTH };
  ({ cardWidth: c6, rowWidth } = tmp4(tmp3[20])(obj2));
  const tmp6 = tmp4(tmp3[20])(obj2);
  if (null != rowWidth) {
    let obj3 = { width: rowWidth };
    tmp7 = obj3;
  }
  const items1 = [value];
  const tmp2Result = tmp2(tmp3[16]);
  stateFromStores = tmp2Result.useStateFromStores(items1, () => WishlistStore.getWishlist(wishlistId));
  const items2 = [value];
  const tmp2Result3 = tmp2(tmp3[16]);
  const stateFromStores1 = tmp2Result3.useStateFromStores(items2, () => WishlistStore.isFetching(wishlistId));
  const items3 = [closure_11, UserProfileStore];
  const tmp2Result4 = tmp2(tmp3[16]);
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
  const memo = obj7.useMemo(() => {
    let found;
    if (stateFromStores != null) {
      const items = stateFromStores.items;
      found = items.filter((item) => {
        const obj = wishlistId(isUserProfileEditingRefresh[22]);
        return obj.isEligibleWishlistItemOnMobile(item, { isWishlistOwner: true });
      });
    }
    if (found == null) {
      found = [];
    }
    return found;
  }, items5);
  const items6 = [wishlistId, value, stateFromStores, analyticsContext, analyticsLocations2];
  const callback = obj7.useCallback(() => {
    let tmp9;
    const WishlistVisibility = WishlistVisibility2.WishlistVisibility;
    const tmp2 = first ? WishlistVisibility.PRIVATE : WishlistVisibility.PUBLIC;
    closure_10(!first);
    const obj = WishlistActionCreatorsDefault;
    const result = obj.updateWishlistVisibility(wishlistId, tmp2);
    const obj2 = { analyticsLocations: analyticsLocations2, wishlistId, action: first ? constants.WISHLIST_TOGGLE_PRIVATE : constants.WISHLIST_TOGGLE_PUBLIC, productLines: tmp9 };
    const trackUserProfileWishlistAction = UserProfileAnalyticsUtils.trackUserProfileWishlistAction;
    UserProfileAnalyticsUtils;
    const merged = Object.assign(analyticsContext);
    tmp9 = undefined;
    if (null != stateFromStores) {
      tmp9 = getWishlistProductLines(tmp8);
    }
    const result1 = trackUserProfileWishlistAction(obj2);
  }, items6);
  const useCallback = analyticsLocations2.useCallback;
  let closure_0 = _asyncToGenerator(async (arg0, value) => {
    let intl;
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
        return { value: "IconComponent", done: "IconComponent" };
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
            obj3 = analyticsContext(isUserProfileEditingRefresh[23]);
            return obj5;
          }
        } else {
          if (1 === tmp4) {
            c3 = 0;
            const obj6 = { text: intl.string(closure_0(isUserProfileEditingRefresh[26]).t["rTU7/z"]) };
            const open = analyticsContext(isUserProfileEditingRefresh[25]).open;
            const tmp8 = analyticsContext(isUserProfileEditingRefresh[25]);
            intl = closure_0(isUserProfileEditingRefresh[26]).intl;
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
            c3 = 0;
          }
          c4 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp18) {
        if (0 === c3) {
          c4 = 3;
          throw tmp18;
        } else {
          c2 = 1;
        }
      }
    }
  });
  const items7 = [wishlistId, analyticsLocations2];
  closure_11 = useCallback(function() {
    return closure_0(...arguments);
  }, items7);
  let obj4 = { scrollable: true, startExpanded: true, title: intl.string(tmp2(tmp3[26]).t["OEgx/4"]), children: null };
  const tmp4Result = tmp4(tmp3[27]);
  intl = tmp2(tmp3[26]).intl;
  let obj5 = { contentContainerStyle: { paddingBottom: bottom }, children: null };
  let obj6 = { style: tmp.container, children: null };
  const obj8 = { style: tmp.toggleRow, children: closure_15(TableRowGroup, obj9) };
  const BottomSheetScrollView = tmp2(tmp3[28]).BottomSheetScrollView;
  const tmp18 = closure_16;
  obj9 = { hasIcons: false, children: closure_15(TableSwitchRow, obj10) };
  TableRowGroup = tmp2(tmp3[29]).TableRowGroup;
  obj10 = { label: intl2.string(tmp2(tmp3[26]).t.b2nFyA), subLabel: intl3.string(tmp2(tmp3[26]).t.dw58pE), value, onValueChange: callback };
  TableSwitchRow = tmp2(tmp3[30]).TableSwitchRow;
  intl2 = tmp2(tmp3[26]).intl;
  intl3 = tmp2(tmp3[26]).intl;
  const items8 = [closure_15(stateFromStores, obj8), ];
  if (stateFromStores1) {
    if (null == stateFromStores) {
      let obj11 = { style: tmp.loadingContainer, children: tmp16(c6, {}) };
      tmp16Result = tmp16(tmp19, obj11);
    }
    items8[1] = tmp16Result;
    obj6.children = items8;
    obj5.children = tmp18(stateFromStores, obj6);
    obj4.children = closure_15(BottomSheetScrollView, obj5);
    return closure_15(tmp4Result, obj4);
  }
  tmp16Result = null;
  if (0 !== memo.length) {
    const obj12 = {
      style: items9,
      children: memo.map((sku) => {
          let IconButton;
          let TrashIcon;
          let combined;
          let items;
          let obj5;
          let obj6;
          let tmp7;
          let tmp8;
          let tmp = null;
          if (null != sku.sku) {
            const obj = { style: itemWrapper.itemWrapper, exiting: tmp7, layout: tmp8, children: items };
            tmp7 = undefined;
            const View = analyticsContext(isUserProfileEditingRefresh[14]).View;
            const tmp2 = closure_1_16;
            const tmp5 = itemWrapper;
            if (!closure_4) {
              tmp7 = exitingAnimation;
            }
            tmp8 = undefined;
            if (!closure_4) {
              tmp8 = closure_1_18;
            }
            ({ sku: obj2.sku, isOwned: obj2.isOwned } = sku);
            const obj3 = { sku: null, isOwned: null, size, backgroundColor: analyticsContext(isUserProfileEditingRefresh[13]).colors.BACKGROUND_SURFACE_HIGHEST, accessibilityHidden: true };
            const tmp3Result = analyticsContext(isUserProfileEditingRefresh[31]);
            items = [closure_1_15(tmp3Result, obj3), ];
            let str = "primary-overlay";
            const obj4 = { style: tmp5.deleteButton, children: closure_1_15(IconButton, obj5) };
            IconButton = wishlistId(tmp4[32]).IconButton;
            const tmp12 = stateFromStores;
            if (isUserProfileEditingRefresh) {
              str = "secondary-overlay";
            }
            obj5 = {
              variant: str,
              size: "sm",
              icon: closure_1_15(TrashIcon, obj6),
              onPress() {
                  return closure_11(sku.skuId);
                },
              accessibilityLabel: combined
            };
            if (isUserProfileEditingRefresh) {
              TrashIcon = tmp13(tmp4[33]).HeartIcon;
            } else {
              TrashIcon = tmp13(tmp4[34]).TrashIcon;
            }
            const isOwned = sku.isOwned;
            obj6 = { size: "sm", color: analyticsContext(isUserProfileEditingRefresh[13]).colors.ICON_FEEDBACK_CRITICAL };
            const intl = tmp13(tmp4[26]).intl;
            const obj11 = { productName: sku.skuName };
            const formatToPlainStringResult = intl.formatToPlainString(wishlistId(isUserProfileEditingRefresh[26]).t["IBBF8/"], obj11);
            if (isOwned) {
              const intl2 = tmp13(tmp4[26]).intl;
              const _HermesInternal = HermesInternal;
              combined = "" + formatToPlainStringResult + ", " + intl2.string(tmp13(tmp4[26]).t["6cfuDj"]);
            } else {
              combined = formatToPlainStringResult;
            }
            items[1] = closure_1_15(tmp12, obj4);
            tmp = tmp2(View, obj, sku.skuId);
          }
          return tmp;
        })
    };
    items9 = [tmp.itemsContainer, tmp7];
    tmp16Result = tmp16(tmp19, obj12);
  }
};
