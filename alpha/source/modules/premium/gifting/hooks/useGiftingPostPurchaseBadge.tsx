// Module ID: 13980
// Function ID: 13981
// Name: useGiftingPostPurchaseBadge
// Dependencies: [19, 8901, 13950, 504, 8786, 13952, 8906, 1113, 2983, 2977, 10497, 2]
// Exports: useGiftingPostPurchaseBadge

// Module 13980 (useGiftingPostPurchaseBadge)
import BadgeDirectoryStore2 from "BadgeDirectoryStore" /* 8901 */;
import react_mod from "react" /* 19 */;
import GiftingBadgeConstants from "GiftingBadgeConstants" /* 13950 */;
import size from "module_2" /* 2 */;

let dependencyMap;

let metroImportAll;
let metroImportDefault;
let metroRequire;
let react = react_mod;
let closure_5 = BadgeDirectoryStore2.getSingleRequirementThreshold;
({ getNextTierForProgress: metroRequire, getRemainingGiftsToNextTier: metroImportDefault, getTierForProgress: metroImportAll } = GiftingBadgeConstants);
const TierState = { UNLOCKED: "unlocked", CURRENT: "current", LOCKED: "locked" };
const result = size.fileFinishedImporting("modules/premium/gifting/hooks/useGiftingPostPurchaseBadge.tsx");

export { TierState };
export function useGiftingPostPurchaseBadge(badgeProgress) {
  let _undefined;
  let closure_3;
  let constants;
  let formatToPlainString2Result;
  let obj7;
  let simple_icon_url1;
  let str;
  const prePurchaseProgress = badgeProgress.prePurchaseProgress;
  let stateFromStores;
  let memo;
  dependencyMap = undefined;
  react = undefined;
  let simple_icon_url;
  let tmp = stateFromStores;
  const quantity = badgeProgress.quantity;
  let obj = stateFromStores(504);
  let items = [simple_icon_url];
  stateFromStores = obj.useStateFromStores(items, () => simple_icon_url.getBadgeById(stateFromStores(_undefined[4]).BadgeId.GIFTING));
  let obj2 = react;
  let tiers;
  const useMemo = react.useMemo;
  const tmp3 = simple_icon_url;
  if (stateFromStores != null) {
    tiers = stateFromStores.tiers;
  }
  const items1 = [tiers];
  memo = useMemo(() => {
    let tiers;
    if (stateFromStores != null) {
      tiers = stateFromStores.tiers;
    }
    if (tiers == null) {
      tiers = [];
    }
    const items = [...tiers];
    return items.sort((arg0, arg1) => {
      const tmp = closure_1_5(arg0);
      return tmp - closure_1_5(arg1);
    });
  }, items1);
  const sum = prePurchaseProgress + quantity;
  dependencyMap = sum;
  const tmp8 = closure_8(memo, prePurchaseProgress);
  let tmp9 = closure_8(memo, sum);
  react = tmp9;
  const tmp10 = closure_6(memo, sum);
  const tmp11 = closure_7(memo, sum);
  let tmp12 = null != tmp9;
  if (tmp12) {
    let key1;
    const key = tmp9.key;
    if (tmp8 != null) {
      key1 = tmp8.key;
    }
    tmp12 = key !== key1;
  }
  let key2 = null;
  if (tmp12) {
    key2 = tmp9.key;
  }
  const items2 = [tmp3];
  const items3 = [key2];
  const tmpResult = tmp(504);
  const stateFromStores1 = tmpResult.useStateFromStores(items2, () => {
    if (null == key2) {
      return false;
    } else {
      const badgeById = simple_icon_url.getBadgeById(stateFromStores(c2[4]).BadgeId.GIFTING);
      let has_updates;
      if (badgeById != null) {
        has_updates = badgeById.has_updates;
      }
      return true === has_updates && badgeById.current_tier === tmp;
    }
  }, items3);
  const tmpResult3 = tmp(13952);
  const tmp16 = stateFromStores1 && tmpResult3.useIsBadgeUnreadStateEnabled({ location: "GiftingPostPurchaseModal", hasUnread: stateFromStores1 });
  let closure_1 = tmp16;
  const items4 = [tmp16];
  const effect = obj2.useEffect(() => {
    const tmp = closure_1;
    if (tmp) {
      const obj = stateFromStores(c2[6]);
      obj.ackBadge(stateFromStores(c2[4]).BadgeId.GIFTING);
    }
  }, items4);
  simple_icon_url = undefined;
  if (stateFromStores != null) {
    simple_icon_url = stateFromStores.simple_icon_url;
  }
  const items5 = [memo, tmp9, sum, simple_icon_url];
  const memo1 = obj2.useMemo(() => {
    let key;
    return memo.map((name, index) => {
      let LOCKED;
      let formatToPlainStringResult;
      let min;
      let num;
      let num5;
      let str = name.name;
      if (str == null) {
        str = "";
      }
      let key1;
      if (name.key != null) {
        key1 = key.key;
      }
      if (name.key === key1) {
        LOCKED = constants.CURRENT;
        const intl2 = stateFromStores(c2[7]).intl;
        const obj2 = { tierName: str };
        formatToPlainStringResult = intl2.formatToPlainString(memo(c2[8]).I8RvS0, obj2);
      } else if (_undefined >= closure_2_5(name)) {
        LOCKED = constants.UNLOCKED;
        formatToPlainStringResult = str;
      } else {
        LOCKED = constants.LOCKED;
        const intl = stateFromStores(c2[7]).intl;
        const obj = { tierName: str };
        formatToPlainStringResult = intl.formatToPlainString(memo(c2[8])["DymT/f"], obj);
      }
      const obj3 = { tier: name, state: LOCKED, a11yLabel: formatToPlainStringResult, iconUrl: simple_icon_url, incomingFill: num, outgoingFill: min(2 * num5, 1), isFirst: null == closure_1_1[index - 1], isLast: null == closure_1_1[index + 1] };
      simple_icon_url = name.simple_icon_url;
      if (simple_icon_url == null) {
        simple_icon_url = closure_1_4;
      }
      num = 0;
      if (null != closure_1_1[index - 1]) {
        let num2 = 0;
        const _Math = Math;
        if (null != name) {
          let bound;
          const tmp21 = closure_2_5(closure_1_1[index - 1]);
          const tmp22 = closure_2_5(name);
          if (tmp22 <= tmp21) {
            let num3 = 0;
            if (_undefined >= tmp22) {
              num3 = 1;
            }
            bound = num3;
          } else {
            const _Math2 = Math;
            const _Math3 = Math;
            bound = Math.min(Math.max((tmp19 - tmp21) / (tmp22 - tmp21), 0), 1);
          }
          num2 = bound;
        }
        num = max(2 * num2 - 1, 0);
      }
      num5 = 0;
      const _Math4 = Math;
      min = Math.min;
      if (null != closure_1_1[index + 1]) {
        let bound1;
        const tmp26 = closure_2_5(name);
        const tmp27 = closure_2_5(closure_1_1[index + 1]);
        if (tmp27 <= tmp26) {
          let num6 = 0;
          if (_undefined >= tmp27) {
            num6 = 1;
          }
          bound1 = num6;
        } else {
          const _Math5 = Math;
          const _Math6 = Math;
          bound1 = Math.min(Math.max((tmp24 - tmp26) / (tmp27 - tmp26), 0), 1);
        }
        num5 = bound1;
      }
      return obj3;
    });
  }, items5);
  let tmp19 = null;
  if (0 !== memo1.length) {
    let stringResult;
    let tmp23;
    if (null == tmp10) {
      const intl3 = tmp(1113).intl;
      stringResult = intl3.string(memo(2983)["MM/fZo"]);
      tmp23 = memo;
    } else {
      let name;
      if (tmp9 != null) {
        name = tmp9.name;
      }
      if (null == name) {
        let intl2 = tmp(1113).intl;
        const tmp24 = memo;
        stringResult = intl2.string(memo(2977)["0MB2C6"]);
        tmp23 = memo;
      } else {
        let intl = tmp(1113).intl;
        const formatToPlainString = intl.formatToPlainString;
        let tmp21 = memo;
        if (tmp12) {
          let obj3 = { tierName: tmp9.name };
          stringResult = formatToPlainString(tmp21(2983).IPIZLu, obj3);
          tmp23 = tmp21;
        } else {
          const obj4 = { tierName: tmp9.name };
          stringResult = formatToPlainString(tmp21(2977).bwyQt8, obj4);
          tmp23 = tmp21;
        }
      }
    }
    const obj5 = { title: stringResult, subtitle: formatToPlainString2Result, tiers: memo1, progressRing: obj7 };
    formatToPlainString2Result = null;
    if (null != tmp10) {
      formatToPlainString2Result = null;
      if (null != tmp11) {
        const intl4 = tmp(1113).intl;
        const formatToPlainString2 = intl4.formatToPlainString;
        const obj6 = { count: tmp11, tierName: str };
        str = tmp10.name;
        const prop = tmp23(2983)["qJsqv/"];
        if (str == null) {
          str = "";
        }
        formatToPlainString2Result = formatToPlainString2(prop, obj6);
      }
    }
    const getGiftingBadgeProgressPercent = tmp(10497).getGiftingBadgeProgressPercent;
    tmp(10497);
    obj7 = { percent: getGiftingBadgeProgressPercent(sum, tmp9, tmp10), iconUrl: simple_icon_url1 };
    if (tmp9 == null) {
      tmp9 = tmp10;
    }
    simple_icon_url1 = undefined;
    if (tmp9 != null) {
      simple_icon_url1 = tmp9.simple_icon_url;
    }
    if (simple_icon_url1 == null) {
      simple_icon_url1 = simple_icon_url;
    }
    tmp19 = obj5;
  }
  return tmp19;
}
