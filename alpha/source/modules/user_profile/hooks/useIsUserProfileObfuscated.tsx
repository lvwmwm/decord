// Module ID: 11881
// Function ID: 11882
// Name: useIsUserProfileObfuscated
// Dependencies: [7847, 504, 2]
// Exports: default

// Module 11881 (useIsUserProfileObfuscated)
import UserProfileStore from "UserProfileStore" /* 7847 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

function getIsUserProfileObfuscated(user, userProfile) {
  let bio;
  if (userProfile != null) {
    bio = userProfile.bio;
  }
  let tmp2 = "" === bio;
  if (tmp2) {
    let pronouns;
    if (userProfile != null) {
      pronouns = userProfile.pronouns;
    }
    tmp2 = "" === pronouns;
  }
  if (tmp2) {
    let banner;
    if (userProfile != null) {
      banner = userProfile.banner;
    }
    tmp2 = undefined === banner;
  }
  if (tmp2) {
    let accentColor;
    if (userProfile != null) {
      accentColor = userProfile.accentColor;
    }
    tmp2 = undefined === accentColor;
  }
  if (tmp2) {
    tmp2 = user.flags === user.publicFlags;
  }
  if (tmp2) {
    let badges;
    if (userProfile != null) {
      badges = userProfile.badges;
    }
    let tmp8 = null == badges;
    if (!tmp8) {
      let length;
      if (userProfile != null) {
        const badges1 = userProfile.badges;
        if (badges1 != null) {
          length = badges1.length;
        }
      }
      tmp8 = 0 === length;
    }
    tmp2 = tmp8;
  }
  return tmp2;
}
const result = size.fileFinishedImporting("modules/user_profile/hooks/useIsUserProfileObfuscated.tsx");

export default function useIsUserProfileObfuscated(user) {
  _require = user;
  const items = [UserProfileStore];
  const obj = require("get initialized");
  return getIsUserProfileObfuscated(user, obj.useStateFromStores(items, () => UserProfileStore.getUserProfile(user.id)));
};
export { getIsUserProfileObfuscated };
