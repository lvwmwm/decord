// Module ID: 10275
// Function ID: 10276
// Name: GiftingBadgesUtils
// Dependencies: [19, 8794, 1388, 1112, 2999, 504, 5186, 4987, 8678, 8799, 2]
// Exports: getGiftingBadgeAccessibilityLabel, getGiftingBadgeProgressPercent, getGiftingBadgeTierIconUrl, useIsEligibleToShowGiftingBadgeCoachmark

// Module 10275 (GiftingBadgesUtils)
import intl2 from "intl" /* 1112 */;
import _modDef2999 from "module_2999" /* 2999 */;
import BadgeId from "BadgeId" /* 8678 */;
import BadgeDirectoryStore2 from "BadgeDirectoryStore" /* 8794 */;
import BadgeDirectoryActionCreators from "BadgeDirectoryActionCreators" /* 8799 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1388 */;
import size from "module_2" /* 2 */;

const BadgeDirectoryStore = BadgeDirectoryStore2;
let currentUser;

let closure_5 = BadgeDirectoryStore2.getSingleRequirementThreshold;
let result = size.fileFinishedImporting("modules/premium/gifting/GiftingBadgesUtils.tsx");

export function getGiftingBadgeAccessibilityLabel(name) {
  let str;
  const count = closure_5(name);
  if (name != null) {
    str = name.name;
  }
  if (str == null) {
    str = "";
  }
  const intl = intl2.intl;
  return "" + str + ", " + intl.formatToPlainString(_modDef2999.qvx9E4, { count });
}
export function getGiftingBadgeProgressPercent(badgeProgress, currentTier, nextTier) {
  let num3;
  const tmp = closure_5(currentTier);
  const tmp2 = closure_5(nextTier);
  if (null != nextTier) {
    let num6 = 100;
    if (tmp2 > 0) {
      num6 = badgeProgress / tmp2 * 100;
    }
    num3 = num6;
  } else {
    num3 = 100;
    if (tmp > 0) {
      const _Math = Math;
      num3 = Math.min(tmp, badgeProgress) / tmp * 100;
    }
  }
  return Math.min(Math.max(num3, 0), 100);
}
export function getGiftingBadgeTierIconUrl(nextTier) {
  let prop;
  if (nextTier != null) {
    prop = nextTier.complex_icon_static_url;
  }
  if (prop == null) {
    let simple_icon_url;
    if (nextTier != null) {
      simple_icon_url = nextTier.simple_icon_url;
    }
    prop = simple_icon_url;
  }
  return prop;
}
export function useIsEligibleToShowGiftingBadgeCoachmark() {
  let badgeById;
  let obj = arg0;
  if (arg0 === undefined) {
    obj = {};
  }
  let flag = obj.enabled;
  if (flag === undefined) {
    flag = true;
  }
  let stateFromStores;
  const items = [UserStore];
  const obj2 = stateFromStores(504);
  stateFromStores = obj2.useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    let flag;
    if (currentUser != null) {
      flag = currentUser.hasHadPremium();
    }
    if (flag == null) {
      flag = false;
    }
    return flag;
  });
  const obj3 = stateFromStores(5186);
  const result = obj3.useIsDismissibleContentDismissed_UNSAFE(stateFromStores(4987).DismissibleContent.NEW_GIFTING_BADGES_COACHMARK);
  const items1 = [BadgeDirectoryStore];
  let tmp4 = !result;
  const obj4 = stateFromStores(504);
  const stateFromStores1 = obj4.useStateFromStores(items1, () => badgeById.getBadgeById(stateFromStores(dependencyMap[8]).BadgeId.GIFTING));
  if (!result) {
    tmp4 = flag;
  }
  if (tmp4) {
    tmp4 = stateFromStores;
  }
  stateFromStores = tmp4;
  const items2 = [tmp4];
  const effect = react.useEffect(() => {
    const tmp = stateFromStores;
    if (tmp) {
      const obj = BadgeDirectoryActionCreators;
      const badge = obj.fetchBadge(BadgeId.BadgeId.GIFTING);
    }
  }, items2);
  if (tmp4) {
    tmp4 = null != stateFromStores1;
  }
  return tmp4;
}
