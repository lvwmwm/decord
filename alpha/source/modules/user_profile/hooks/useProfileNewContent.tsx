// Module ID: 16247
// Function ID: 16248
// Name: useProfileNewContent
// Dependencies: [8870, 1391, 7925, 16248, 16249, 16250, 504, 7934, 7933, 8869, 2]
// Exports: default

// Module 16247 (useProfileNewContent)
import ProfileReadStateUtils from "ProfileReadStateUtils" /* 7933 */;
import ProfileReadStateSection from "ProfileReadStateSection" /* 7934 */;
import WishlistStore from "WishlistStore" /* 8870 */;
import UserStore from "UserStore" /* 1391 */;
import UserProfileStore from "UserProfileStore" /* 7925 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, profileReadStateSectionAckedAt;

let closure_6 = { hasNewWishlistItems: false, newWishlistItemCount: 0, shouldLogExposure: false, hasNewWidgets: false, shouldLogWidgetExposure: false };
const result = size.fileFinishedImporting("modules/user_profile/hooks/useProfileNewContent.tsx");

export default function useProfileNewContent(id) {
  _require = id;
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  const isItemShown = obj.isItemShown;
  let profileReadStateConfigPeek;
  const obj2 = require("ProfileReadStateExperiment");
  profileReadStateConfigPeek = obj2.useProfileReadStateConfigPeek();
  const obj3 = require("ProfileWidgetReadStateExperiment");
  const profileWidgetReadStateConfigPeek = obj3.useProfileWidgetReadStateConfigPeek();
  const tmp3 = isItemShown(profileReadStateConfigPeek[5])(id);
  let currentUser = tmp3;
  let items = [UserProfileStore, currentUser];
  let items1 = [id, profileReadStateConfigPeek];
  const obj4 = require("get initialized");
  const stateFromStores = obj4.useStateFromStores(items, () => {
    if (null != profileReadStateConfigPeek) {
      id = id.id;
      currentUser = UserStore.getCurrentUser();
      let id1;
      if (currentUser != null) {
        id1 = currentUser.id;
      }
      if (id !== id1) {
        const firstWishlistId = UserProfileStore.getFirstWishlistId(tmp7.id);
        if (null == firstWishlistId) {
          return null;
        } else {
          const wishlistSettings = obj2.getWishlistSettings(tmp7.id, firstWishlistId);
          profileReadStateSectionAckedAt = obj2.getProfileReadStateSectionAckedAt(tmp7.id, ProfileReadStateSection.ProfileReadStateSection.WISHLIST);
          let tmp6 = null;
          const obj = ProfileReadStateUtils;
          if (obj.hasWishlistBeenUpdatedSinceAcked(wishlistSettings, profileReadStateSectionAckedAt)) {
            tmp6 = firstWishlistId;
          }
          return tmp6;
        }
      }
    }
    return null;
  }, items1);
  const obj5 = require("useWishlistHooks");
  const obj6 = { wishlistId: stateFromStores, userId: id.id };
  const fetchWishlist = obj5.useFetchWishlist(obj6);
  const items2 = [UserProfileStore, currentUser, profileWidgetReadStateConfigPeek];
  const items3 = [id, profileReadStateConfigPeek, profileWidgetReadStateConfigPeek, tmp3, isItemShown];
  const obj7 = require("get initialized");
  return obj7.useStateFromStoresObject(items2, () => {
    let enabled1;
    let tmp12;
    id = profileReadStateSectionAckedAt.id;
    currentUser = currentUser.getCurrentUser();
    let id1;
    if (currentUser != null) {
      id1 = currentUser.id;
    }
    if (id === id1) {
      return closure_1_6;
    } else {
      profileReadStateSectionAckedAt = profileReadStateSectionAckedAt.getProfileReadStateSectionAckedAt(tmp.id, id(profileReadStateConfigPeek[7]).ProfileReadStateSection.WISHLIST);
      let num = 0;
      if (null != profileReadStateConfigPeek) {
        num = 0;
        if (null != profileReadStateSectionAckedAt) {
          let items1;
          let firstWishlistId = null;
          if (currentUser) {
            firstWishlistId = obj2.getFirstWishlistId(tmp.id);
          }
          if (null != firstWishlistId) {
            const wishlist = profileWidgetReadStateConfigPeek.getWishlist(firstWishlistId);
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
      }
      let num2 = 0;
      if (null != profileWidgetReadStateConfigPeek) {
        const getNewWidgets = id(profileReadStateConfigPeek[8]).getNewWidgets;
        id(profileReadStateConfigPeek[8]);
        const widgets = obj2.getWidgets(tmp.id);
        num2 = getNewWidgets(widgets, obj2.getProfileReadStateSectionAckedAt(tmp.id, tmp15(tmp16[7]).ProfileReadStateSection.WIDGETS)).length;
      }
      let enabled;
      if (profileReadStateConfigPeek != null) {
        enabled = tmp18.enabled;
      }
      let flag = true;
      let obj = { hasNewWishlistItems: tmp12, newWishlistItemCount: num, shouldLogExposure: num > 0, hasNewWidgets: true === enabled1 && num2 > 0, shouldLogWidgetExposure: num2 > 0 };
      enabled1 = undefined;
      tmp12 = true === enabled && num > 0;
      if (profileWidgetReadStateConfigPeek != null) {
        enabled1 = tmp8.enabled;
      }
      return obj;
    }
  }, items3);
};
