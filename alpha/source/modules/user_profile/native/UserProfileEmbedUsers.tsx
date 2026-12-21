// Module ID: 12200
// Function ID: 12201
// Name: UserProfileEmbedUsers
// Dependencies: [32, 5929, 12201, 8882, 12207, 2]
// Exports: areUserProfileEmbedUsersEqual, collectUserProfileEmbedUserIds, getUnloadedUserProfileEmbedFrameSkuIds, getUserProfileEmbedUsers

// Module 12200 (UserProfileEmbedUsers)
import CodedLink from "CodedLink" /* 5929 */;
import UserProfileEmbedCard from "UserProfileEmbedCard" /* 12201 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import size from "module_2" /* 2 */;

let set;

const items = [];
let map = new Map();
const items1 = [];
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfileEmbedUsers.tsx");

export const NO_USER_PROFILE_EMBED_USER_IDS = items;
export const NO_USER_PROFILE_EMBED_USERS = map;
export const NO_USER_PROFILE_EMBED_FRAME_SKU_IDS = items1;
export function collectUserProfileEmbedUserIds(arr) {
  set = new Set();
  const item = arr.forEach((getContentMessage) => {
    const codedLinks = getContentMessage.getContentMessage().codedLinks;
    for (const item10009 of codedLinks) {
      let code = item10009.code;
      if (item10009.type === CodedLink.CodedLinkType.USER_PROFILE) {
        let addResult = set.add(code);
      }
      continue;
    }
  });
  if (0 === set.size) {
    arr = items;
  } else {
    const _Array = Array;
    arr = Array.from(set);
  }
  return arr;
}
export function getUserProfileEmbedUsers(arg0, guild_id, id) {
  if (0 === arg0.length) {
    return map;
  } else {
    const _Map = Map;
    const self = this;
    const self2 = this;
    map = new Map();
    const iter = arg0[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      set = map.set;
      let obj = UserProfileEmbedCard;
      let result = set(nextResult, obj.userProfileEmbedCardKey(nextResult, guild_id, id));
      continue;
    }
    return map;
  }
}
export function getUnloadedUserProfileEmbedFrameSkuIds(arg0, guildId) {
  let arr;
  set = new Set();
  const iter = arg0[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp3 = require;
    let tmp2 = nextResult;
    let obj2 = UserProfileEmbedCard;
    if (!obj2.isUserProfileEmbedRestricted(nextResult)) {
      let tmp3Result = tmp3(8882);
      let displayProfile = tmp3Result.getDisplayProfile(tmp2, guildId);
      let skuId;
      if (displayProfile != null) {
        let profileFrame = displayProfile.profileFrame;
        if (profileFrame != null) {
          skuId = profileFrame.skuId;
        }
      }
      let tmp8 = skuId;
      let tmp9 = null != skuId;
      if (tmp9) {
        let tmp3Result2 = tmp3(12207);
        tmp9 = null == tmp3Result2.getUserProfileEmbedProfileFrame(tmp8);
      }
      if (tmp9) {
        let addResult = set.add(tmp8);
      }
    }
    continue;
  }
  if (0 === set.size) {
    arr = items1;
  } else {
    const _Array = Array;
    arr = Array.from(set);
  }
  return arr;
}
export function areUserProfileEmbedUsersEqual(size, size2) {
  if (size === size2) {
    return true;
  } else if (size.size !== size2.size) {
    return false;
  } else {
    const obj = size[Symbol.iterator]();
    while (obj !== undefined) {
      let tmp6 = _slicedToArray(tmp3, 2);
      if (size2.get(tmp6[0]) !== tmp6[1]) {
        obj.return();
        let flag = false;
        return false;
      }
    }
    return true;
  }
}
