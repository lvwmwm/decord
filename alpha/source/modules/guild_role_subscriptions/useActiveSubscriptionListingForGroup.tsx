// Module ID: 18907
// Function ID: 18908
// Name: useActiveSubscriptionListingForGroup
// Dependencies: [32, 19, 2184, 2185, 5129, 504, 17285, 7706, 2]
// Exports: default

// Module 18907 (useActiveSubscriptionListingForGroup)
import SubscriptionPlanActionCreators from "SubscriptionPlanActionCreators" /* 7706 */;
import subscriptionUtils from "subscriptionUtils" /* 17285 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import SubscriptionPlanStore from "SubscriptionPlanStore" /* 2184 */;
import SubscriptionStore from "SubscriptionStore" /* 2185 */;
import GuildRoleSubscriptionsStore from "GuildRoleSubscriptionsStore" /* 5129 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let react = react_mod;
const weakMap = new WeakMap();
let result = size.fileFinishedImporting("modules/guild_role_subscriptions/useActiveSubscriptionListingForGroup.tsx");

export default function useActiveSubscriptionListingForGroup(arg0) {
  let closure_0;
  let closure_3;
  let first;
  let id;
  let nextPeriodEnd;
  let stateFromStores;
  _require = arg0;
  let tmp = _require;
  let tmp2 = stateFromStores;
  let obj = require("get initialized");
  const items = [nextPeriodEnd];
  stateFromStores = obj.useStateFromStores(items, () => nextPeriodEnd.getSubscriptions());
  let obj2 = react;
  const tmp4 = first(react.useState(() => Date.now()), 2);
  first = tmp4[0];
  react = tmp4[1];
  const items1 = [stateFromStores, first];
  const memo = react.useMemo(() => {
    let obj2;
    let obj3;
    if (null == stateFromStores) {
      return { roleSubscriptionsByPlanIds: {}, nextPeriodEnd: null };
    } else {
      const _Math = Math;
      let value = weakMap.get(tmp);
      const obj5 = weakMap;
      const tmp10 = first;
      if (null == value) {
        const _Date = Date;
        const timestamp = Date.now();
        const result = obj5.set(tmp, timestamp);
        value = timestamp;
      }
      const maxResult = max(tmp10, value);
      const _Object = Object;
      const values = Object.values(tmp);
      const obj = { roleSubscriptionsByPlanIds: obj2.getActiveRoleSubscriptionsByPlanId(values, maxResult), nextPeriodEnd: obj3.getNextRoleSubscriptionPeriodEnd(values, maxResult) };
      obj2 = subscriptionUtils;
      obj3 = subscriptionUtils;
      return obj;
    }
  }, items1);
  ({ roleSubscriptionsByPlanIds: SubscriptionPlanStore, nextPeriodEnd } = memo);
  const items2 = [nextPeriodEnd, first];
  const effect = react.useEffect(() => {
    if (null != nextPeriodEnd) {
      const _Math = Math;
      const _Math2 = Math;
      const _Date = Date;
      const _setTimeout = setTimeout;
      const timeout = setTimeout(() => closure_1_3(Date.now()), Math.min(Math.max(tmp - Date.now(), 0), 2147483647));
      return () => clearTimeout(closure_0);
    }
  }, items2);
  let obj3 = require("get initialized");
  const items3 = [id];
  const stateFromStoresObject = obj3.useStateFromStoresObject(items3, () => {
    let tmp2 = null;
    let subscriptionGroupListing = null;
    if (null != closure_0) {
      subscriptionGroupListing = GuildRoleSubscriptionsStore.getSubscriptionGroupListing(tmp3);
    }
    let prop;
    if (subscriptionGroupListing != null) {
      prop = subscriptionGroupListing.subscription_listings_ids;
    }
    if (prop == null) {
      prop = [];
    }
    for (const item10017 of prop) {
      let subscriptionListing = GuildRoleSubscriptionsStore.getSubscriptionListing(item10017);
      id = undefined;
      if (subscriptionListing != null) {
        id = subscriptionListing.subscription_plans[0].id;
      }
      if (null != id) {
        let tmp;
        let tmp13 = SubscriptionPlanStore[tmp10];
        if (null != tmp13) {
          tmp2 = tmp13;
          tmp = subscriptionListing;
          obj.return();
          break;
        }
        let obj2 = { activeSubscription: tmp2, activeSubscriptionListing: tmp };
        return obj2;
      }
      continue;
    }
  });
  const activeSubscriptionListing = stateFromStoresObject.activeSubscriptionListing;
  let first1;
  const activeSubscription = stateFromStoresObject.activeSubscription;
  if (activeSubscriptionListing != null) {
    first1 = activeSubscriptionListing.subscription_plans[0];
  }
  id = undefined;
  if (first1 != null) {
    id = first1.id;
  }
  let sku_id;
  if (first1 != null) {
    sku_id = first1.sku_id;
  }
  const items4 = [SubscriptionPlanStore];
  const tmpResult = tmp(tmp2[5]);
  const activeSubscriptionPlanFromStore = tmpResult.useStateFromStores(items4, () => {
    let value = null;
    if (null != id) {
      value = SubscriptionPlanStore.get(tmp);
    }
    return value;
  });
  let soft_deleted;
  if (activeSubscriptionListing != null) {
    soft_deleted = activeSubscriptionListing.soft_deleted;
  }
  const items5 = [activeSubscriptionPlanFromStore, sku_id, soft_deleted];
  const effect1 = obj2.useEffect(() => {
    const isFetchingForSKUResult = null != activeSubscriptionPlanFromStore || null == sku_id || SubscriptionPlanStore.isFetchingForSKU(sku_id);
    if (!isFetchingForSKUResult) {
      const obj = SubscriptionPlanActionCreators;
      const subscriptionPlansForSKU = obj.fetchSubscriptionPlansForSKU(sku_id, undefined, undefined, soft_deleted);
    }
  }, items5);
  return { activeSubscription, activeSubscriptionListing, activeSubscriptionPlanFromStore };
};
