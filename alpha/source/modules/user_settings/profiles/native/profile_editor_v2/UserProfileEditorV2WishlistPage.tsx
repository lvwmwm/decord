// Module ID: 16620
// Function ID: 16621
// Name: UserProfileEditorV2WishlistPage
// Dependencies: [5, 19, 17, 7847, 8793, 1389, 1071, 1073, 8785, 21, 5242, 575, 1113, 7666, 8872, 15757, 504, 8791, 15841, 8900, 8345, 7693, 5671, 15938, 2125, 8799, 5249, 5953, 5762, 5776, 13817, 8100, 13137, 15930, 13954, 8781, 2]
// Exports: default

// Module 16620 (UserProfileEditorV2WishlistPage)
import react_native from "react-native" /* 17 */;
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import CollectiblesShopConstants from "CollectiblesShopConstants" /* 1073 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7693 */;
import CollectiblesActionCreators from "CollectiblesActionCreators" /* 8345 */;
import Constants2 from "Constants" /* 8785 */;
import WishlistRecord from "WishlistRecord" /* 8793 */;
import UserProfileAnalyticsUtils from "UserProfileAnalyticsUtils" /* 8900 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react_mod from "react" /* 19 */;
import UserProfileStore from "UserProfileStore" /* 7847 */;
import UserStore from "UserStore" /* 1389 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let c2, currentUser, dependencyMap;

let closure_12;
let closure_14;
let map1;
let obj2;
let obj3;
let obj4;
function WishlistContent(userId) {
  let ArrowsUpDownIcon;
  let c4;
  let constants;
  let constants2;
  let intl;
  let intl2;
  let intl3;
  let items6;
  let items7;
  let obj10;
  let obj13;
  let obj6;
  let onLayout;
  let ref;
  let removeButton;
  let rowWidth;
  let tmp17;
  let width;
  userId = userId.userId;
  const editingDisabled = userId.editingDisabled;
  react = undefined;
  let stateFromStores;
  let wishlist;
  let closure_7;
  let tmp = closure_15();
  dependencyMap = tmp;
  let tmp3 = dependencyMap;
  let tmp2 = editingDisabled;
  const analyticsLocations = editingDisabled(7666)().analyticsLocations;
  let tmp4 = editingDisabled(8872)();
  ({ width, ref, onLayout } = tmp4);
  let tmp6;
  const tmp5 = editingDisabled(15757);
  if (null != width) {
    let obj = { containerWidth: width, sidePadding: 0 };
    tmp6 = obj;
  }
  ({ cardWidth: c4, rowWidth } = tmp5(tmp6));
  let tmp8 = userId;
  tmp5(tmp6);
  let obj2 = userId(504);
  let items = [wishlist];
  let items1 = [userId];
  stateFromStores = obj2.useStateFromStores(items, () => UserProfileStore.getFirstWishlistId(userId), items1);
  let obj3 = userId(8791);
  wishlist = obj3.useFetchWishlist({ wishlistId: stateFromStores, userId }).wishlist;
  const items2 = [wishlist];
  const memo = react.useMemo(() => {
    let found;
    if (wishlist != null) {
      const items = wishlist.items;
      found = items.filter((sku) => {
        let result = null != sku.sku;
        if (result) {
          const obj = userId(removeButton[18]);
          result = obj.isEligibleWishlistItemOnMobile(sku, { isWishlistOwner: true });
        }
        return result;
      });
    }
    if (found == null) {
      found = [];
    }
    return found;
  }, items2);
  const items3 = [userId, analyticsLocations, stateFromStores];
  const items4 = [userId, analyticsLocations, stateFromStores, wishlist];
  const callback = react.useCallback(() => {
    let items;
    let items1;
    const obj = { userId, analyticsLocations, wishlistId: stateFromStores, action: constants2.PRESS_ADD_WISHLIST_ITEM, productLines: new Set(items) };
    items = [SKUProductLines.COLLECTIBLES];
    const trackUserProfileWishlistAction = UserProfileAnalyticsUtils.trackUserProfileWishlistAction;
    UserProfileAnalyticsUtils;
    new Set(items);
    const result = trackUserProfileWishlistAction(obj);
    const tmp4 = CollectiblesActionCreators;
    const openCollectiblesShopMobile = tmp4.openCollectiblesShopMobile;
    const obj2 = { analyticsSource: AnalyticsLocationDefault.USER_PROFILE_WISHLIST, analyticsLocations: items1, screen: constants.FEATURED_PAGE };
    items1 = [AnalyticsLocationDefault.USER_PROFILE_WISHLIST];
    const result1 = openCollectiblesShopMobile(obj2);
  }, items3);
  const callback1 = react.useCallback(() => {
    let tmp3;
    if (null != stateFromStores) {
      const obj2 = { userId, analyticsLocations, wishlistId: stateFromStores, action: constants2.PRESS_EDIT_WISHLIST, productLines: tmp3 };
      tmp3 = undefined;
      const trackUserProfileWishlistAction = UserProfileAnalyticsUtils.trackUserProfileWishlistAction;
      UserProfileAnalyticsUtils;
      const tmp11 = analyticsLocations;
      const tmp7 = require;
      const tmp8 = dependencyMap;
      if (null != wishlist) {
        tmp3 = getWishlistProductLines(tmp13);
      }
      const result = trackUserProfileWishlistAction(obj2);
      const obj3 = { wishlistId: stateFromStores, analyticsLocations: tmp11, isUserProfileEditingRefresh: true };
      const obj = ActionSheetActionCreatorsDefault;
      obj.openLazy(tmp7(2125)(15938, tmp8.paths), "EditWishlistActionSheet", obj3);
    }
  }, items4);
  const useCallback = react.useCallback;
  let closure_0 = analyticsLocations(function*(arg0, value) {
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
            if (null != stateFromStores) {
              c3 = 1;
              c2 = 2;
              c4 = 1;
              const obj5 = { value: obj3.removeSkuFromWishlist(tmp23, tmp22, c3), done: false };
              obj3 = editingDisabled(removeButton[25]);
              return obj5;
            }
          }
        } else if (1 === tmp4) {
          c3 = 0;
          const obj6 = { text: intl2.string(closure_0(removeButton[12]).t["rTU7/z"]) };
          const open = editingDisabled(removeButton[27]).open;
          const tmp16 = editingDisabled(removeButton[27]);
          intl2 = closure_0(removeButton[12]).intl;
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
          const AccessibilityAnnouncer = closure_0(removeButton[26]).AccessibilityAnnouncer;
          const announce = AccessibilityAnnouncer.announce;
          const intl = closure_0(removeButton[12]).intl;
          announce(intl.string(closure_0(removeButton[12]).t.DSXOiP));
          c3 = 0;
        }
        c4 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp27) {
        if (0 === c3) {
          c4 = 3;
          throw tmp27;
        } else {
          c2 = 1;
        }
      }
    }
  });
  const items5 = [stateFromStores, analyticsLocations];
  closure_7 = useCallback(function() {
    return closure_0(...arguments);
  }, items5);
  let obj4 = { style: tmp.header, children: items6 };
  const tmp13 = closure_14;
  let obj5 = { variant: "body-sm/semibold", color: "text-subtle", children: intl.formatToPlainString(userId(1113).t.r6Y1Lg, obj6) };
  const Text = userId(5762).Text;
  intl = userId(1113).intl;
  obj6 = { count: memo.length };
  items6 = [closure_12(Text, obj5), ];
  const obj7 = { style: tmp.headerButtons, children: items7 };
  const obj8 = { size: "sm", variant: "secondary", icon: closure_12(userId(13817).PlusMediumIcon, { size: "xs" }), text: intl2.string(userId(1113).t.SDUwM0), onPress: callback, disabled: editingDisabled };
  const Button = userId(5776).Button;
  intl2 = userId(1113).intl;
  items7 = [closure_12(Button, obj8), ];
  let tmp15Result = null;
  if (null != stateFromStores) {
    const obj9 = { size: "sm", variant: "secondary", icon: closure_12(ArrowsUpDownIcon, obj10), onPress: callback1, disabled: editingDisabled, accessibilityLabel: intl3.string(tmp8(1113).t["OEgx/4"]) };
    let IconButton = tmp8(8100).IconButton;
    obj10 = { size: "sm", color: tmp2(575).colors.CONTROL_SECONDARY_TEXT_DEFAULT };
    ArrowsUpDownIcon = tmp8(13137).ArrowsUpDownIcon;
    intl3 = tmp8(1113).intl;
    tmp15Result = tmp15(IconButton, obj9);
  }
  items7[1] = tmp15Result;
  items6[1] = closure_13(stateFromStores, obj7);
  const children = [tmp12(tmp14, obj4), ];
  if (null == stateFromStores) {
    let tmp15Result2;
    if (0 === memo.length) {
      tmp15Result2 = tmp15(tmp8(15930).WishlistEmptyState, {});
    } else {
      const items9 = [tmp.items, ];
      let tmp18;
      const obj11 = { ref, style: tmp.gridWrapper, onLayout, children: closure_12(stateFromStores, obj13) };
      if (null != rowWidth) {
        tmp18 = { width: rowWidth };
        const obj12 = { width: rowWidth };
      }
      items9[1] = tmp18;
      obj13 = {
        style: items9,
        children: memo.map((sku) => {
              let HeartIcon;
              let IconButton;
              let combined;
              let obj3;
              let obj4;
              let tmp = null;
              if (null != sku.sku) {
                const obj = { sku: null, isOwned: null, size, backgroundColor: editingDisabled(removeButton[11]).colors.BACKGROUND_SURFACE_HIGH, accessibilityHidden: true };
                ({ sku: obj.sku, isOwned: obj.isOwned } = sku);
                const tmp7 = editingDisabled(removeButton[34]);
                const items = [closure_1_12(tmp7, obj), ];
                const obj2 = { style: removeButton.removeButton, children: closure_1_12(IconButton, obj3) };
                obj3 = {
                  size: "sm",
                  variant: "secondary-overlay",
                  icon: closure_1_12(HeartIcon, obj4),
                  onPress() {
                      return closure_7(sku.skuId);
                    },
                  disabled: editingDisabled,
                  accessibilityLabel: combined
                };
                IconButton = userId(removeButton[31]).IconButton;
                obj4 = { size: "sm", color: editingDisabled(removeButton[11]).colors.ICON_FEEDBACK_CRITICAL };
                HeartIcon = userId(removeButton[35]).HeartIcon;
                const intl = userId(removeButton[12]).intl;
                const obj5 = { productName: sku.skuName };
                const formatToPlainStringResult = intl.formatToPlainString(userId(removeButton[12]).t["IBBF8/"], obj5);
                combined = formatToPlainStringResult;
                const tmp2 = closure_1_13;
                if (sku.isOwned) {
                  const intl2 = tmp10(tmp6[12]).intl;
                  const _HermesInternal = HermesInternal;
                  combined = "" + formatToPlainStringResult + ", " + intl2.string(tmp10(tmp6[12]).t["6cfuDj"]);
                }
                const obj6 = { children: items };
                items[1] = closure_1_12(stateFromStores, obj2);
                tmp = tmp2(tmp3, obj6, sku.skuId);
              }
              return tmp;
            })
      };
      tmp15Result2 = tmp15(tmp14, obj11);
    }
    tmp17 = tmp15Result2;
  } else {
    tmp17 = null;
  }
  children[1] = tmp17;
  return closure_13(tmp13, { children });
}
let react = react_mod;
const View = react_native.View;
const getWishlistProductLines = WishlistRecord.getWishlistProductLines;
const SKUProductLines = Constants.SKUProductLines;
let closure_10 = CollectiblesShopConstants.CollectiblesMobileShopScreen;
let closure_11 = Constants2.TrackUserProfileWishlistActions;
({ jsx: closure_12, jsxs: map1, Fragment: closure_14 } = Fragment);
let createStyles = createStyles_mod;
let obj = { header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" }, headerButtons: obj2, gridWrapper: { alignItems: "center" }, items: obj3, removeButton: obj4 };
obj2 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", flexWrap: "wrap", gap: nativeDefault.space.PX_16 };
obj4 = { position: "absolute", top: nativeDefault.space.PX_8, end: nativeDefault.space.PX_8, zIndex: 1 };
let closure_15 = createStyles(obj);
let result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditorV2WishlistPage.tsx");

export default function UserProfileEditorV2WishlistPage(editingDisabled) {
  editingDisabled = editingDisabled.editingDisabled;
  const items = [UserStore];
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  let tmp2 = null;
  if (null != stateFromStores) {
    const obj2 = { userId: stateFromStores, editingDisabled };
    tmp2 = authStore2(WishlistContent, obj2);
  }
  return tmp2;
};
