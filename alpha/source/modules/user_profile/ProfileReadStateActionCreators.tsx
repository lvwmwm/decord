// Module ID: 16056
// Function ID: 16057
// Name: ProfileReadStateActionCreators
// Dependencies: [5, 8873, 1390, 7923, 3, 7932, 16027, 16057, 7931, 1288, 16058, 572, 2]
// Exports: ackProfileWidgets, ackProfileWishlist, canAckProfileWishlist

// Module 16056 (ProfileReadStateActionCreators)
import LoggerDefault from "Logger" /* 3 */;
import ProfileReadStateUtils from "ProfileReadStateUtils" /* 7931 */;
import ProfileReadStateSection from "ProfileReadStateSection" /* 7932 */;
import ProfileReadStateExperiment from "ProfileReadStateExperiment" /* 16027 */;
import ProfileWidgetReadStateExperiment from "ProfileWidgetReadStateExperiment" /* 16057 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import WishlistStore from "WishlistStore" /* 8873 */;
import UserStore from "UserStore" /* 1390 */;
import UserProfileStore from "UserProfileStore" /* 7923 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, ackedAt, closure_5, closure_6;

function canTrackProfile(arg0, arg1) {
  const currentUser = UserStore.getCurrentUser();
  let id;
  if (currentUser != null) {
    id = currentUser.id;
  }
  let tmp3 = arg0 !== id;
  if (tmp3) {
    let tmp7;
    if (ProfileReadStateSection.ProfileReadStateSection.WISHLIST === arg1) {
      const tmp5Result = ProfileReadStateExperiment;
      tmp7 = null != tmp5Result.getProfileReadStateConfigPeek();
    } else if (ProfileReadStateSection.ProfileReadStateSection.WIDGETS === arg1) {
      const tmp5Result2 = ProfileWidgetReadStateExperiment;
      tmp7 = null != tmp5Result2.getProfileWidgetReadStateConfigPeek();
    }
    tmp3 = tmp7;
  }
  return tmp3;
}
function ackProfileSection() {
  return obj(...arguments);
}
let obj = function _ackProfileSection() {
  obj = _asyncToGenerator(async (arg0, value, arg2) => {
    function sendAck() {
      return closure_1_12(...arguments);
    }
    let closure_0 = arg0;
    let closure_1 = value;
    let closure_2 = arg2;
    if (c8 === 2) {
      c8 = 3;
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
      let c6;
      try {
        let combined;
        let deleteResult2;
        c8 = 2;
        if (0 === c7) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_4 = tmp;
            combined = undefined;
            currentUser = currentUser.getCurrentUser();
            let id;
            const tmp42 = closure_2;
            if (currentUser != null) {
              id = currentUser.id;
            }
            if (null != id) {
              if (canTrackProfile(closure_0, closure_1)) {
                const _HermesInternal = HermesInternal;
                combined = "" + id + ":" + tmp40 + ":" + tmp41;
                deleteResult2 = map.get(combined);
                if (null != deleteResult2) {
                  c8 = 3;
                  const obj4 = { value: deleteResult2, done: true };
                  return obj4;
                } else if (tmp42()) {
                  const tmp29 = sendAck(closure_0, id, closure_1);
                  const result = map.set(combined, tmp29);
                  c6 = 1;
                  c7 = 2;
                  c8 = 1;
                  const obj5 = { value: tmp29, done: false };
                  return obj5;
                }
              }
            }
          }
        } else if (1 === tmp4) {
          c6 = 0;
          deleteResult2 = closure_132_8.delete(combined);
          throw closure_5;
        } else if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 0;
          closure_132_8.delete(combined);
          c8 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          c6 = 0;
          closure_132_8.delete(combined);
        }
        c8 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp32) {
        closure_5 = tmp32;
        if (0 === c6) {
          c8 = 3;
          throw tmp32;
        } else {
          c7 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
obj = function _sendAck() {
  obj = _asyncToGenerator(async (ownerId, arg1, arg2) => {
    let closure_1 = arg1;
    let closure_2 = arg2;
    let c8 = 0;
    let c9 = 0;
    let c7 = 0;
    return (async (arg0, value, arg2) => {
      let ProfileReadStateEndpoints;
      let items;
      let obj4;
      if (c9 === 2) {
        c9 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c9 = 2;
          if (0 === c8) {
            if (arg0 === 1) {
              c9 = 3;
              throw value;
            } else if (arg0 === 2) {
              c9 = 3;
              return { value, done: true };
            } else {
              closure_5 = tmp;
              closure_4 = tmp4;
              ackedAt = undefined;
              c7 = 1;
              const HTTP = require("HTTPUtils").HTTP;
              const request = { url: ProfileReadStateEndpoints.PROFILE_READ_STATE(ownerId), body: obj4, rejectWithError: true };
              const put = HTTP.put;
              ProfileReadStateEndpoints = require("ProfileReadStateEndpoints").ProfileReadStateEndpoints;
              obj4 = { sections: items };
              items = [closure_2];
              c8 = 2;
              c9 = 1;
              const obj5 = { value: put(request), done: false };
              return obj5;
            }
          } else {
            if (1 === c8) {
              c7 = 0;
              closure_4 = closure_6;
              const _HermesInternal = HermesInternal;
              closure_133_7.warn("Failed to ack profile " + closure_2, closure_4);
            } else if (2 === c8) {
              if (arg0 === 1) {
                c9 = 3;
                throw value;
              } else if (arg0 === 2) {
                c7 = 0;
                c9 = 3;
                return { value, done: true };
              } else {
                ackedAt = value;
                const currentUser = closure_133_5.getCurrentUser();
                let id;
                if (currentUser != null) {
                  id = currentUser.id;
                }
                if (id !== closure_1) {
                  c7 = 0;
                  c9 = 3;
                  return { value: "IconComponent", done: "IconComponent" };
                } else {
                  const obj7 = { type: "PROFILE_READ_STATE_ACK", ownerId, ackedAt };
                  const dispatch = closure_133_1(closure_133_2[11]).dispatch;
                  closure_133_1(closure_133_2[11]);
                  const obj8 = closure_133_0(closure_133_2[8]);
                  const result = obj8.parseProfileReadState(ackedAt.body);
                  ackedAt = result;
                  if (result == null) {
                    ackedAt = {};
                  }
                  c8 = 3;
                  c9 = 1;
                  const obj9 = { value: dispatch(obj7), done: false };
                  return obj9;
                }
              }
            } else if (arg0 === 1) {
              c9 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 0;
              c9 = 3;
              return { value, done: true };
            } else {
              c7 = 0;
            }
            c9 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp17) {
          closure_6 = tmp17;
          if (0 === c7) {
            c9 = 3;
            throw tmp17;
          } else {
            c8 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
let closure_7 = new LoggerDefault("ProfileReadStateActionCreators");
const tmp2 = new LoggerDefault("ProfileReadStateActionCreators");
const map = new Map();
let result = size.fileFinishedImporting("modules/user_profile/ProfileReadStateActionCreators.tsx");

export function canAckProfileWishlist(id, wishlistId) {
  if (null != wishlistId) {
    if (null != WishlistStore.getWishlist(wishlistId)) {
      if (!WishlistStore.isFetching(wishlistId)) {
        if (null == WishlistStore.getError(wishlistId)) {
          const wishlistSettings = UserProfileStore.getWishlistSettings(id, wishlistId);
          let updated_at;
          obj = UserProfileStore;
          if (wishlistSettings != null) {
            updated_at = wishlistSettings.updated_at;
          }
          let shouldAckWishlistResult = null == updated_at || obj3.getUpdatedAt(wishlistId) === updated_at;
          if (shouldAckWishlistResult) {
            const obj2 = ProfileReadStateUtils;
            shouldAckWishlistResult = obj2.shouldAckWishlist(wishlistSettings, obj.getProfileReadState(id));
          }
          return shouldAckWishlistResult;
        }
      }
    }
  }
  return false;
}
export function ackProfileWishlist(ownerId) {
  _require = ownerId;
  return ackProfileSection(ownerId, require("ProfileReadStateSection").ProfileReadStateSection.WISHLIST, () => {
    const firstWishlistId = UserProfileStore.getFirstWishlistId(ownerId);
    let flag = false;
    if (null != firstWishlistId) {
      flag = false;
      if (null != WishlistStore.getWishlist(firstWishlistId)) {
        flag = false;
        if (!WishlistStore.isFetching(firstWishlistId)) {
          flag = false;
          if (null == WishlistStore.getError(firstWishlistId)) {
            const wishlistSettings = obj.getWishlistSettings(tmp, firstWishlistId);
            let updated_at;
            if (wishlistSettings != null) {
              updated_at = wishlistSettings.updated_at;
            }
            let shouldAckWishlistResult = null == updated_at || obj2.getUpdatedAt(firstWishlistId) === updated_at;
            if (shouldAckWishlistResult) {
              const obj3 = ProfileReadStateUtils;
              shouldAckWishlistResult = obj3.shouldAckWishlist(wishlistSettings, obj.getProfileReadState(tmp));
            }
            flag = shouldAckWishlistResult;
          }
        }
      }
    }
    return flag;
  });
}
export function ackProfileWidgets(ownerId) {
  _require = ownerId;
  return ackProfileSection(ownerId, require("ProfileReadStateSection").ProfileReadStateSection.WIDGETS, () => {
    const userProfile = UserProfileStore.getUserProfile(ownerId);
    let fetchError;
    if (userProfile != null) {
      fetchError = userProfile.fetchError;
    }
    let shouldAckWidgetsResult = null == fetchError;
    if (shouldAckWidgetsResult) {
      const shouldAckWidgets = ProfileReadStateUtils.shouldAckWidgets;
      ProfileReadStateUtils;
      const widgets = obj.getWidgets(tmp);
      const widgetUpdatedAt = obj.getWidgetUpdatedAt(tmp);
      shouldAckWidgetsResult = shouldAckWidgets(widgets, widgetUpdatedAt, obj.getProfileReadState(tmp));
    }
    return shouldAckWidgetsResult;
  });
}
