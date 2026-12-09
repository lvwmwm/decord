// Module ID: 15744
// Function ID: 15745
// Name: useBadgeDirectoryNuxPopoverVariant
// Dependencies: [32, 19, 8830, 504, 559, 1088, 8835, 13935, 15745, 2]
// Exports: useBadgeDirectoryNuxPopoverVariant

// Module 15744 (useBadgeDirectoryNuxPopoverVariant)
import BadgeDirectoryActionCreators from "BadgeDirectoryActionCreators" /* 8835 */;
import BadgeDirectoryNuxGraphicUtils from "BadgeDirectoryNuxGraphicUtils" /* 15745 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import BadgeDirectoryStore from "BadgeDirectoryStore" /* 8830 */;
import size from "module_2" /* 2 */;

function useBadgeDirectoryNuxPopoverState(currentUserId) {
  let tmp8;
  currentUserId = currentUserId.currentUserId;
  let flag = currentUserId.fetchCatalog;
  if (flag === undefined) {
    flag = true;
  }
  let stateFromStores;
  let first;
  let ref;
  let obj = currentUserId(stateFromStores[3]);
  const items = [ref];
  const items1 = [currentUserId];
  stateFromStores = obj.useStateFromStores(items, () => {
    const hasCatalogForResult = null != currentUserId && BadgeDirectoryStore.hasCatalogFor(tmp);
    return hasCatalogForResult;
  }, items1);
  let obj2 = currentUserId(stateFromStores[3]);
  const items2 = [ref];
  const items3 = [currentUserId];
  const stateFromStores1 = obj2.useStateFromStores(items2, () => {
    const result = null != currentUserId && BadgeDirectoryStore.hasCatalogFetchErrorFor(tmp);
    return result;
  }, items3);
  first = stateFromStores1(first.useState(() => {
    const tmp = flag(stateFromStores[4]);
    const result = 5 * flag(stateFromStores[5]).Millis.SECOND;
    const tmp2 = new tmp(result, 5 * flag(stateFromStores[5]).Millis.MINUTE);
    return tmp2;
  }), 1)[0];
  ref = first.useRef(null);
  const items4 = [currentUserId, flag, stateFromStores, stateFromStores1, first];
  const effect = first.useEffect(() => {
    if (null != currentUserId) {
      const tmp10 = flag;
      if (tmp10) {
        const tmp2 = stateFromStores;
        if (tmp2) {
          first.succeed();
        } else {
          const tmp3 = stateFromStores1;
          if (tmp3) {
            const obj2 = first;
            if (first.fails < 3) {
              obj2.fail(() => {
                const obj = currentUserId(stateFromStores[6]);
                return obj.fetchBadgeDirectory(closure_1_0, { isRetry: true });
              });
              return () => first.cancel();
            }
          } else if (ref.current !== currentUserId) {
            ref.current = currentUserId;
            let obj = BadgeDirectoryActionCreators;
            const badgeDirectory = obj.fetchBadgeDirectory(tmp);
          }
        }
      }
    }
  }, items4);
  const items5 = [ref];
  const items6 = [currentUserId];
  const obj3 = currentUserId(stateFromStores[3]);
  const stateFromStores2 = obj3.useStateFromStores(items5, () => {
    let tmp;
    let num = 0;
    if (null != currentUserId) {
      const badges = BadgeDirectoryStore.getBadges(tmp);
      num = badges.filter((badge_id) => {
        const BETA_BADGE_IDS = currentUserId(stateFromStores[7]).BETA_BADGE_IDS;
        const tmp = BETA_BADGE_IDS.has(badge_id.badge_id) && badge_id.owned;
        return tmp;
      }).length;
    }
    return num;
  }, items6);
  const items7 = [ref];
  const items8 = [currentUserId];
  const obj4 = currentUserId(stateFromStores[3]);
  const stateFromStoresArray = obj4.useStateFromStoresArray(items7, () => {
    let badgeDirectoryNuxGraphicIconUrls;
    if (null != currentUserId) {
      const obj = BadgeDirectoryNuxGraphicUtils;
      badgeDirectoryNuxGraphicIconUrls = obj.getBadgeDirectoryNuxGraphicIconUrls(BadgeDirectoryStore.getBadges(tmp));
    } else {
      badgeDirectoryNuxGraphicIconUrls = [];
    }
    return badgeDirectoryNuxGraphicIconUrls;
  }, items8);
  const items9 = [currentUserId, stateFromStores, stateFromStores2, stateFromStoresArray];
  const memo = first.useMemo(() => {
    let tmp = null;
    if (null != currentUserId) {
      tmp = null;
      if (stateFromStores) {
        let obj;
        if (stateFromStores2 > 0) {
          obj = { variant: "progress", newBadgeCount: tmp3, badgeIconUrls: stateFromStoresArray };
          const obj2 = { variant: "progress", newBadgeCount: tmp3, badgeIconUrls: stateFromStoresArray };
        } else {
          obj = { variant: "no-progress" };
        }
        tmp = obj;
      }
    }
    return tmp;
  }, items9);
  if (flag) {
    let num = 3;
    flag = first.fails < 3;
  }
  const obj5 = { variantProps: memo, isPending: tmp8 };
  tmp8 = null != currentUserId && !stateFromStores;
  if (tmp8) {
    let tmp9 = !stateFromStores1;
    if (stateFromStores1) {
      tmp9 = flag;
    }
    tmp8 = tmp9;
  }
  return obj5;
}
let result = size.fileFinishedImporting("modules/badges/useBadgeDirectoryNuxPopoverVariant.tsx");

export { useBadgeDirectoryNuxPopoverState };
export function useBadgeDirectoryNuxPopoverVariant(currentUserId) {
  return useBadgeDirectoryNuxPopoverState(currentUserId).variantProps;
}
