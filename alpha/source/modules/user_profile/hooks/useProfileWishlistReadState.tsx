// Module ID: 16420
// Function ID: 16421
// Name: useProfileWishlistReadState
// Dependencies: [32, 19, 8988, 8027, 504, 8036, 16421, 2]
// Exports: default

// Module 16420 (useProfileWishlistReadState)
import ProfileReadStateSection from "ProfileReadStateSection" /* 8036 */;
import ProfileReadStateActionCreators from "ProfileReadStateActionCreators" /* 16421 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import WishlistStore from "WishlistStore" /* 8988 */;
import UserProfileStore from "UserProfileStore" /* 8027 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/user_profile/hooks/useProfileWishlistReadState.tsx");

export default function useProfileWishlistReadState(ownerId) {
  let tmp6;
  let tmp7;
  ownerId = ownerId.ownerId;
  const wishlistId = ownerId.wishlistId;
  let flag = ownerId.isVisible;
  if (flag === undefined) {
    flag = true;
  }
  let stateFromStores1;
  let closure_4;
  let tmp = ownerId;
  let obj = ownerId(wishlistId[4]);
  const items = [UserProfileStore];
  const items1 = [ownerId];
  const stateFromStores = obj.useStateFromStores(items, () => {
    let profileReadStateSectionAckedAt = null;
    if (null != ownerId) {
      profileReadStateSectionAckedAt = UserProfileStore.getProfileReadStateSectionAckedAt(tmp, ProfileReadStateSection.ProfileReadStateSection.WISHLIST);
    }
    return profileReadStateSectionAckedAt;
  }, items1);
  [tmp6, tmp7] = flag(stateFromStores1.useState(undefined), 2);
  const obj2 = stateFromStores1;
  const tmp2 = wishlistId;
  const tmp3 = UserProfileStore;
  const tmp5 = flag(stateFromStores1.useState(undefined), 2);
  const tmp8 = flag || undefined === tmp6;
  if (!tmp8) {
    tmp7(undefined);
  }
  const tmp10 = flag && null != ownerId && undefined === tmp6;
  if (tmp10) {
    tmp7(stateFromStores);
  }
  const items2 = [closure_4, tmp3];
  const items3 = [ownerId, wishlistId];
  const tmpResult = tmp(tmp2[4]);
  stateFromStores1 = tmpResult.useStateFromStores(items2, () => {
    let result = null != ownerId;
    if (result) {
      const obj = ProfileReadStateActionCreators;
      result = obj.canAckProfileWishlist(tmp, wishlistId);
    }
    return result;
  }, items3);
  closure_4 = tmp14;
  const items4 = [flag, undefined !== tmp6, stateFromStores1, ownerId];
  const effect = obj2.useEffect(() => {
    const tmp = flag && closure_4 && stateFromStores1 && null != ownerId;
    if (tmp) {
      const obj = ProfileReadStateActionCreators;
      obj.ackProfileWishlist(ownerId);
    }
  }, items4);
  return tmp6;
};
