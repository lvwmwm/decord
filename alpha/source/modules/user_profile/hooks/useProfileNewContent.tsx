// Module ID: 16392
// Function ID: 16393
// Name: useProfileNewContent
// Dependencies: [8988, 1392, 8027, 16393, 16394, 504, 8036, 8035, 8987, 2]
// Exports: default

// Module 16392 (useProfileNewContent)
import ProfileReadStateUtils from "ProfileReadStateUtils" /* 8035 */;
import ProfileReadStateSection from "ProfileReadStateSection" /* 8036 */;
import WishlistStore from "WishlistStore" /* 8988 */;
import UserStore from "UserStore" /* 1392 */;
import UserProfileStore from "UserProfileStore" /* 8027 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, currentUser, profileReadStateSectionAckedAt;

let closure_6 = { hasNewWishlistItems: false, newWishlistItemCount: 0, hasNewWidgets: false, shouldLogWidgetExposure: false };
const result = size.fileFinishedImporting("modules/user_profile/hooks/useProfileNewContent.tsx");

export default function useProfileNewContent(id) {
  _require = id;
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  const isItemShown = obj.isItemShown;
  let profileWidgetReadStateConfigPeek;
  const obj2 = require("ProfileWidgetReadStateExperiment");
  profileWidgetReadStateConfigPeek = obj2.useProfileWidgetReadStateConfigPeek();
  const tmp2 = isItemShown(profileWidgetReadStateConfigPeek[4])(id);
  let wishlist = tmp2;
  let items = [UserProfileStore, UserStore];
  let items1 = [id];
  const obj3 = require("get initialized");
  const stateFromStores = obj3.useStateFromStores(items, () => {
    id = id.id;
    currentUser = UserStore.getCurrentUser();
    let id1;
    if (currentUser != null) {
      id1 = currentUser.id;
    }
    if (id === id1) {
      return null;
    } else {
      const firstWishlistId = UserProfileStore.getFirstWishlistId(tmp.id);
      if (null == firstWishlistId) {
        return null;
      } else {
        const wishlistSettings = obj2.getWishlistSettings(tmp.id, firstWishlistId);
        profileReadStateSectionAckedAt = obj2.getProfileReadStateSectionAckedAt(tmp.id, ProfileReadStateSection.ProfileReadStateSection.WISHLIST);
        let tmp8 = null;
        const obj = ProfileReadStateUtils;
        if (obj.hasWishlistBeenUpdatedSinceAcked(wishlistSettings, profileReadStateSectionAckedAt)) {
          tmp8 = firstWishlistId;
        }
        return tmp8;
      }
    }
  }, items1);
  const obj4 = require("useWishlistHooks");
  const obj5 = { wishlistId: stateFromStores, userId: id.id };
  const fetchWishlist = obj4.useFetchWishlist(obj5);
  const items2 = [UserProfileStore, UserStore, wishlist];
  const items3 = [id, profileWidgetReadStateConfigPeek, tmp2, isItemShown];
  const obj6 = require("get initialized");
  return obj6.useStateFromStoresObject(items2, () => {
    let enabled;
    id = profileReadStateSectionAckedAt.id;
    currentUser = currentUser.getCurrentUser();
    let id1;
    if (currentUser != null) {
      id1 = currentUser.id;
    }
    if (id === id1) {
      return closure_1_6;
    } else {
      profileReadStateSectionAckedAt = profileReadStateSectionAckedAt.getProfileReadStateSectionAckedAt(tmp.id, id(profileWidgetReadStateConfigPeek[6]).ProfileReadStateSection.WISHLIST);
      let num = 0;
      if (null != profileReadStateSectionAckedAt) {
        let items1;
        let firstWishlistId = null;
        if (wishlist) {
          firstWishlistId = obj2.getFirstWishlistId(tmp.id);
        }
        if (null != firstWishlistId) {
          wishlist = wishlist.getWishlist(firstWishlistId);
          let items;
          if (wishlist != null) {
            items = wishlist.items;
          }
          if (items == null) {
            items = [];
          }
          items1 = items;
        } else {
          items1 = [];
        }
        num = items1.filter((addedAt) => {
          let flag;
          if (isItemShown != null) {
            flag = isItemShown(addedAt);
          }
          if (flag == null) {
            flag = true;
          }
          if (flag) {
            const obj = ProfileReadStateUtils;
            flag = obj.isWishlistItemNew(addedAt.addedAt, profileReadStateSectionAckedAt);
          }
          return flag;
        }).length;
      }
      let num2 = 0;
      if (null != profileWidgetReadStateConfigPeek) {
        const getNewWidgets = id(profileWidgetReadStateConfigPeek[7]).getNewWidgets;
        id(profileWidgetReadStateConfigPeek[7]);
        const widgets = obj2.getWidgets(tmp.id);
        num2 = getNewWidgets(widgets, obj2.getProfileReadStateSectionAckedAt(tmp.id, tmp13(tmp14[6]).ProfileReadStateSection.WIDGETS)).length;
      }
      let obj = { hasNewWishlistItems: num > 0, newWishlistItemCount: num, hasNewWidgets: true === enabled && num2 > 0, shouldLogWidgetExposure: num2 > 0 };
      enabled = undefined;
      if (profileWidgetReadStateConfigPeek != null) {
        enabled = tmp8.enabled;
      }
      let flag = true;
      return obj;
    }
  }, items3);
};
