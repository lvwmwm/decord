// Module ID: 8517
// Function ID: 8518
// Name: FamilyCenterStore
// Dependencies: [32, 6055, 1070, 1392, 8518, 5271, 8519, 11, 8520, 2]

// Module 8517 (FamilyCenterStore)
import SnowflakeUtilsDefault from "SnowflakeUtils" /* 11 */;
import GuildRecordUtils from "GuildRecordUtils" /* 5271 */;
import CountryCodeUtils from "CountryCodeUtils" /* 6055 */;
import FamilyCenterInvoiceUtils from "FamilyCenterInvoiceUtils" /* 8519 */;
import FamilyCenterActionCreatorsDefault from "FamilyCenterActionCreators" /* 8520 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import MobileCacheSnapshotStore from "MobileCacheSnapshotStore" /* 1070 */;
import UserStore from "UserStore" /* 1392 */;
import FamilyCenterConstants from "FamilyCenterConstants" /* 8518 */;
import size from "module_2" /* 2 */;

let closure_16, closure_32, closure_33, closure_35, map, map1, map2, set, set2, set3, set4, set5;

let FAMILY_CENTER_SUB_ROUTES;
let REQUESTS;
let metroRequire;
let tmp;
let tmp2;
const f97463 = (acc, id) => {
  let num;
  const obj = {};
  const merged = Object.assign(acc);
  id = id.id;
  const obj2 = { approximateMemberCount: num };
  const obj3 = GuildRecordUtils;
  const merged1 = Object.assign(obj3.dangerouslyConstructGuildRecordFromUntypedObject(id));
  num = id.approximate_member_count;
  if (num == null) {
    num = 0;
  }
  obj[id] = obj2;
  return obj;
};
const f97464 = (acc, invoice_items) => {
  let sku_id;
  let subscription_plan_id;
  const obj = FamilyCenterInvoiceUtils;
  const primaryInvoiceItem = obj.getPrimaryInvoiceItem(invoice_items.invoice_items);
  if (null != primaryInvoiceItem) {
    ({ sku_id, subscription_plan_id } = primaryInvoiceItem);
    const tmp2 = null == sku_id && null == subscription_plan_id;
    if (!tmp2) {
      const obj3 = { sku_id, subscription_plan_id, total: null, currency: null };
      ({ total: obj2.total, currency: obj2.currency } = invoice_items);
      acc[invoice_items.id] = obj3;
    }
  }
  return acc;
};
const f97465 = (acc, entitlement_id) => {
  acc[entitlement_id.entitlement_id] = entitlement_id;
  return acc;
};
function freshTeenActivityWithMap() {
  map = new Map();
  const USER_ADD = TeenActionDisplayType.USER_ADD;
  set = map.set;
  map1 = new Map();
  const result = set(USER_ADD, map1);
  const GUILD_ADD = TeenActionDisplayType.GUILD_ADD;
  set2 = map.set;
  map2 = new Map();
  set2(GUILD_ADD, map2);
  const USER_INTERACTION = TeenActionDisplayType.USER_INTERACTION;
  set3 = map.set;
  const map3 = new Map();
  set3(USER_INTERACTION, map3);
  const GUILD_INTERACTION = TeenActionDisplayType.GUILD_INTERACTION;
  set4 = map.set;
  const map4 = new Map();
  set4(GUILD_INTERACTION, map4);
  const USER_CALLED = TeenActionDisplayType.USER_CALLED;
  set5 = map.set;
  const map5 = new Map();
  set5(USER_CALLED, map5);
  const TOTAL_VOICE_MINUTES = TeenActionDisplayType.TOTAL_VOICE_MINUTES;
  const set6 = map.set;
  const map6 = new Map();
  set6(TOTAL_VOICE_MINUTES, map6);
  const PURCHASES = TeenActionDisplayType.PURCHASES;
  const set7 = map.set;
  const map7 = new Map();
  set7(PURCHASES, map7);
  const GIFTS = TeenActionDisplayType.GIFTS;
  const set8 = map.set;
  const map8 = new Map();
  set8(GIFTS, map8);
  return map;
}
function processLinkedUsers(linkedUsers) {
  let items = linkedUsers;
  if (linkedUsers === undefined) {
    items = [];
  }
  let tmp;
  if (null != c11) {
    tmp = reduced[c11];
  }
  if (items.length > 0) {
    reduced = items.reduce((acc, user_id) => {
      const obj = {};
      const merged = Object.assign(acc);
      obj[user_id.user_id] = user_id;
      return obj;
    }, {});
  } else {
    reduced = {};
  }
  c14 = true;
  let tmp4 = null != tmp;
  if (tmp4) {
    let link_status;
    if (reduced[tmp.user_id] != null) {
      link_status = tmp6.link_status;
    }
    tmp4 = link_status !== UserLinkStatus.ACTIVE;
  }
  if (tmp4) {
    c11 = null;
    c12 = null;
    closure_15 = freshTeenActivityWithMap();
    let obj = {};
    obj[TeenActionDisplayType.USER_ADD] = 0;
    obj[TeenActionDisplayType.GUILD_ADD] = 0;
    obj[TeenActionDisplayType.USER_INTERACTION] = 0;
    obj[TeenActionDisplayType.GUILD_INTERACTION] = 0;
    obj[TeenActionDisplayType.USER_CALLED] = 0;
    obj[TeenActionDisplayType.TOTAL_VOICE_MINUTES] = 0;
    obj[TeenActionDisplayType.PURCHASES] = 0;
    obj[TeenActionDisplayType.GIFTS] = 0;
    closure_16 = obj;
    topUserActivities = [];
    topGuildActivities = [];
    totalSpendAmount = null;
    totalSpendCurrency = null;
    spendingLimit = null;
    monthlyPurchases = null;
    subscriptionPurchasesAllowed = null;
    closure_32 = {};
    closure_33 = {};
  }
  return reduced;
}
function handleFetchStart() {
  c21 = true;
  c22 = false;
}
function handleInitialLoadFailure() {
  if (c21) {
    c21 = false;
    c22 = true;
  } else {
    return false;
  }
}
function handleTeenActivityFetchFailure() {
  c21 = false;
}
function handleInitialLoad(linkedUsers) {
  let actions;
  let familyCenterTeenActivity;
  let gifts;
  let guilds;
  let invoices;
  let totals;
  ({ familyCenterTeenActivity, ageGroup } = linkedUsers);
  ({ actions, guilds, totals, spendingLimit, monthlyPurchases, subscriptionPurchasesAllowed, invoices, gifts, teenId: c11, rangeStartId: c12 } = familyCenterTeenActivity);
  linkedUsers = linkedUsers.linkedUsers;
  ({ topUserActivities, topGuildActivities, totalSpendAmount, totalSpendCurrency } = familyCenterTeenActivity);
  const tmp = freshTeenActivityWithMap();
  let closure_0 = tmp;
  const item = actions.forEach((display_type) => {
    const value = closure_0.get(display_type.display_type);
    const tmp = undefined === value || value.has(display_type.event_id);
    if (!tmp) {
      const result = value.set(display_type.event_id, display_type);
    }
  });
  closure_15 = tmp;
  if (undefined !== totals) {
    closure_16 = totals;
  }
  closure_35 = guilds.reduce(f97463, closure_35);
  processLinkedUsers(linkedUsers);
  if (null != invoices) {
    closure_32 = invoices.reduce(f97464, {});
  }
  if (null != gifts) {
    closure_33 = gifts.reduce(f97465, {});
  }
  if (spendingLimit == null) {
    spendingLimit = null;
  }
  if (monthlyPurchases == null) {
    monthlyPurchases = null;
  }
  if (subscriptionPurchasesAllowed == null) {
    subscriptionPurchasesAllowed = null;
  }
  if (ageGroup == null) {
    ageGroup = null;
  }
  c21 = false;
  c22 = false;
  const obj = SnowflakeUtilsDefault;
  c23 = obj.fromTimestamp(Date.now());
  c20 = true;
}
function handleLinkedUserFetch(linkedUsers) {
  processLinkedUsers(linkedUsers.linkedUsers);
}
function handleRequestLinkSuccess(linkedUsers) {
  processLinkedUsers(linkedUsers.linkedUsers);
}
function handleTeenActivityFetch(familyCenterTeenActivity) {
  let actions;
  let gifts;
  let guilds;
  let invoices;
  let totals;
  familyCenterTeenActivity = familyCenterTeenActivity.familyCenterTeenActivity;
  if (undefined === familyCenterTeenActivity) {
    return false;
  } else {
    ({ actions, totals, guilds, invoices, gifts, spendingLimit, monthlyPurchases, subscriptionPurchasesAllowed, teenId: c11, rangeStartId: c12 } = familyCenterTeenActivity);
    ({ topUserActivities, topGuildActivities, totalSpendAmount, totalSpendCurrency } = familyCenterTeenActivity);
    const tmp7 = freshTeenActivityWithMap();
    let closure_0 = tmp7;
    const item = actions.forEach((display_type) => {
      const value = closure_0.get(display_type.display_type);
      const tmp = undefined === value || value.has(display_type.event_id);
      if (!tmp) {
        const result = value.set(display_type.event_id, display_type);
      }
    });
    closure_15 = tmp7;
    if (undefined !== totals) {
      closure_16 = totals;
    }
    closure_35 = guilds.reduce(f97463, closure_35);
    let tmp2 = null;
    if (null != invoices) {
      closure_32 = invoices.reduce(f97464, {});
    }
    if (null != gifts) {
      closure_33 = gifts.reduce(f97465, {});
    }
    c21 = false;
    let obj = SnowflakeUtilsDefault;
    const _Date = Date;
    c23 = obj.fromTimestamp(Date.now());
    if (spendingLimit == null) {
      spendingLimit = null;
    }
    if (monthlyPurchases == null) {
      monthlyPurchases = null;
    }
    if (subscriptionPurchasesAllowed == null) {
      subscriptionPurchasesAllowed = null;
    }
  }
}
function handleTeenActivityMoreFetch(familyCenterTeenActivity) {
  let actions;
  let guilds;
  ({ actions, guilds } = familyCenterTeenActivity.familyCenterTeenActivity);
  let closure_0 = closure_15;
  const item = actions.forEach((display_type) => {
    const value = closure_0.get(display_type.display_type);
    const tmp = undefined === value || value.has(display_type.event_id);
    if (!tmp) {
      const result = value.set(display_type.event_id, display_type);
    }
  });
  closure_35 = guilds.reduce(f97463, closure_35);
}
function handleUserLinkStatusUpdate(linkedUsers) {
  processLinkedUsers(linkedUsers.linkedUsers);
}
function handleUserLinkRemove(linkedUsers) {
  processLinkedUsers(linkedUsers.linkedUsers);
}
function handleLinkCodeFetch(arg0) {
  ({ linkCode: c17, expiresAt: c18 } = arg0);
}
function handleTabSelect(tab) {
  ACTIVITY = tab.tab;
}
function handleCurrentUserUpdate(user) {
  user = user.user;
  let users;
  if (undefined === user.linked_users) {
    return false;
  } else {
    users = UserStore.getUsers();
    const linked_users = user.linked_users;
    if (linked_users.some((item) => undefined === closure_0[item.user_id])) {
      const _Object = Object;
      if (user.linked_users.length > Object.keys(reduced).length) {
        const obj = FamilyCenterActionCreatorsDefault;
        const linkedUsers = obj.fetchLinkedUsers();
      }
    }
    processLinkedUsers(user.linked_users);
  }
}
function handleConnectionOpen(linkedUsers) {
  linkedUsers = linkedUsers.linkedUsers;
  if (null == linkedUsers) {
    let flag = false;
    return false;
  } else {
    const tmp2 = processLinkedUsers(linkedUsers.map((item) => {
      let flag;
      const obj = { teen_requires_parental_consent: flag };
      const merged = Object.assign(item);
      flag = undefined;
      if (reduced[item.user_id] != null) {
        flag = tmp2.teen_requires_parental_consent;
      }
      if (flag == null) {
        flag = false;
      }
      return obj;
    }));
  }
}
function handleSetLocationMetadata(countryCode) {
  countryCode = countryCode.countryCode;
  if (null != countryCode) {
    let tmp2 = getCountryCodeByAlpha2(countryCode);
    if (tmp2 == null) {
      tmp2 = null;
    }
    c24 = tmp2;
  }
}
function reset() {
  c11 = null;
  c12 = null;
  closure_15 = freshTeenActivityWithMap();
  closure_16 = { [closure_1_9.USER_ADD]: 0, [closure_1_9.GUILD_ADD]: 0, [closure_1_9.USER_INTERACTION]: 0, [closure_1_9.GUILD_INTERACTION]: 0, [closure_1_9.USER_CALLED]: 0, [closure_1_9.TOTAL_VOICE_MINUTES]: 0, [closure_1_9.PURCHASES]: 0, [closure_1_9.GIFTS]: 0 };
  topUserActivities = [];
  topGuildActivities = [];
  totalSpendAmount = null;
  totalSpendCurrency = null;
  spendingLimit = null;
  monthlyPurchases = null;
  subscriptionPurchasesAllowed = null;
  closure_32 = {};
  closure_33 = {};
  reduced = {};
  c17 = null;
  c18 = null;
  closure_35 = {};
  c21 = false;
  c22 = false;
  c23 = null;
  let pathname;
  if (window != null) {
    const _location = window.location;
    if (_location != null) {
      pathname = _location.pathname;
    }
  }
  if (pathname === FAMILY_CENTER_SUB_ROUTES.FAMILY_CENTER_MY_FAMILY) {
    ACTIVITY = FamilyCenterSubPages.REQUESTS;
  } else {
    let pathname1;
    if (window != null) {
      const _location2 = window.location;
      if (_location2 != null) {
        pathname1 = _location2.pathname;
      }
    }
    if (pathname1 === tmp2.FAMILY_CENTER_SETTINGS) {
      ACTIVITY = FamilyCenterSubPages.SETTINGS;
    } else {
      ACTIVITY = FamilyCenterSubPages.ACTIVITY;
    }
  }
  c14 = false;
  ageGroup = null;
  c20 = false;
}
const getCountryCodeByAlpha2 = CountryCodeUtils.getCountryCodeByAlpha2;
({ FAMILY_CENTER_REFETCH_COOLDOWN: metroRequire, FAMILY_CENTER_SUB_ROUTES } = FamilyCenterConstants);
const FamilyCenterSubPages = FamilyCenterConstants.FamilyCenterSubPages;
const TeenActionDisplayType = FamilyCenterConstants.TeenActionDisplayType;
const UserLinkStatus = FamilyCenterConstants.UserLinkStatus;
let c11 = null;
let c12 = null;
let reduced = {};
let c14 = false;
let closure_15 = freshTeenActivityWithMap();
let PURCHASES = TeenActionDisplayType.PURCHASES;
const authStore3 = { [TeenActionDisplayType.USER_ADD]: 0, [TeenActionDisplayType.GUILD_ADD]: 0, [TeenActionDisplayType.USER_INTERACTION]: 0, [TeenActionDisplayType.GUILD_INTERACTION]: 0, [TeenActionDisplayType.USER_CALLED]: 0, [TeenActionDisplayType.TOTAL_VOICE_MINUTES]: 0, [PURCHASES]: 0, [TeenActionDisplayType.GIFTS]: 0 };
let c17 = null;
let c18 = null;
let pathname;
if (window != null) {
  let _location = window.location;
  if (_location != null) {
    pathname = _location.pathname;
  }
}
let _location2 = FAMILY_CENTER_SUB_ROUTES.FAMILY_CENTER_MY_FAMILY;
if (pathname === _location2) {
  REQUESTS = FamilyCenterSubPages.REQUESTS;
} else {
  _location2 = window;
  let pathname1;
  if (window != null) {
    _location2 = _location2.location;
    if (_location2 != null) {
      pathname1 = _location2.pathname;
    }
  }
  REQUESTS = pathname1 === FAMILY_CENTER_SUB_ROUTES.FAMILY_CENTER_SETTINGS ? FamilyCenterSubPages.SETTINGS : FamilyCenterSubPages.ACTIVITY;
}
let ACTIVITY = REQUESTS;
let c20 = false;
let c21 = false;
let c22 = false;
let c23 = null;
let c24 = null;
let topUserActivities = [];
let topGuildActivities = [];
let totalSpendAmount = null;
let totalSpendCurrency = null;
let spendingLimit = null;
let monthlyPurchases = null;
let subscriptionPurchasesAllowed = null;
const lastOpened = {};
const maxQueryLength = {};
let ageGroup = null;
const authStore6 = {};
class FamilyCenterStore extends MobileCacheSnapshotStore {
  constructor() {
    const obj = {
      CONNECTION_OPEN: handleConnectionOpen,
      CURRENT_USER_UPDATE: handleCurrentUserUpdate,
      CACHE_LOADED_LAZY() {
        return closure_0.loadCache();
      },
      FAMILY_CENTER_INITIAL_LOAD: handleInitialLoad,
      FAMILY_CENTER_FETCH_START: handleFetchStart,
      FAMILY_CENTER_INITIAL_LOAD_FAILURE: handleInitialLoadFailure,
      FAMILY_CENTER_LINKED_USERS_FETCH_SUCCESS: handleLinkedUserFetch,
      FAMILY_CENTER_TEEN_ACTIVITY_FETCH_SUCCESS: handleTeenActivityFetch,
      FAMILY_CENTER_TEEN_ACTIVITY_FETCH_FAILURE: handleTeenActivityFetchFailure,
      FAMILY_CENTER_TEEN_ACTIVITY_MORE_FETCH_SUCCESS: handleTeenActivityMoreFetch,
      FAMILY_CENTER_REQUEST_LINK_SUCCESS: handleRequestLinkSuccess,
      FAMILY_CENTER_REQUEST_LINK_UPDATE_SUCCESS: handleUserLinkStatusUpdate,
      FAMILY_CENTER_REQUEST_LINK_REMOVE_SUCCESS: handleUserLinkRemove,
      FAMILY_CENTER_LINK_CODE_FETCH_SUCCESS: handleLinkCodeFetch,
      FAMILY_CENTER_HANDLE_TAB_SELECT: handleTabSelect,
      SET_LOCATION_METADATA: handleSetLocationMetadata,
      LOGOUT: reset
    };
    const tmp2 = new tmp(obj, handleSetLocationMetadata, new.target, tmp);
    let closure_0 = tmp2;
    return tmp2;
  }
  initialize() {
    this.waitFor(UserStore);
  }
  loadCache() {
    const snapshot = this.readSnapshot(FamilyCenterStore.LATEST_SNAPSHOT_VERSION);
    if (null != snapshot) {
      let tmp2 = processLinkedUsers;
      let num = 0;
      let tmp3 = processLinkedUsers(snapshot.linkedUsers);
      const guilds = snapshot.guilds;
      let tmp4 = closure_35;
      closure_35 = guilds.reduce(f97463, closure_35);
      const teenActivity = snapshot.teenActivity;
      const tmp6 = freshTeenActivityWithMap();
      let closure_0 = tmp6;
      const item = teenActivity.forEach((display_type) => {
        const value = closure_0.get(display_type.display_type);
        const tmp = undefined === value || value.has(display_type.event_id);
        if (!tmp) {
          const result = value.set(display_type.event_id, display_type);
        }
      });
      closure_15 = tmp6;
      const teenActivityTotals = snapshot.teenActivityTotals;
      let obj = {};
      obj[TeenActionDisplayType.USER_ADD] = 0;
      obj[TeenActionDisplayType.GUILD_ADD] = 0;
      obj[TeenActionDisplayType.USER_INTERACTION] = 0;
      obj[TeenActionDisplayType.GUILD_INTERACTION] = 0;
      obj[TeenActionDisplayType.USER_CALLED] = 0;
      obj[TeenActionDisplayType.TOTAL_VOICE_MINUTES] = 0;
      obj[TeenActionDisplayType.PURCHASES] = 0;
      obj[TeenActionDisplayType.GIFTS] = 0;
      closure_16 = teenActivityTotals.reduce((acc, item) => {
        function displayTypeFromString(arg0) {
          const values = Object.values(closure_1_9);
          for (const item10011 of values) {
            if (item10011.toString() === arg0) {
              obj.return();
              return item10011;
            }
          }
        }
        const tmp = _slicedToArray(item.split(":"), 2);
        let tmp2 = tmp[1];
        let tmp3 = displayTypeFromString(tmp[0]);
        let tmp4 = acc;
        if (undefined !== tmp3) {
          const obj = {};
          const merged = Object.assign(acc);
          const _parseInt = parseInt;
          obj[tmp3] = parseInt(tmp2, 10);
          tmp4 = obj;
        }
        return tmp4;
      }, obj);
    }
  }
  takeSnapshot() {
    let entries;
    let items;
    let obj2;
    const obj = { version: FamilyCenterStore.LATEST_SNAPSHOT_VERSION, data: obj2 };
    obj2 = {
      linkedUsers: Object.values(reduced),
      teenActivityTotals: entries.map((item) => {
        let tmp;
        let tmp2;
        [tmp, tmp2] = item;
        return "" + tmp + ":" + tmp2;
      }),
      teenActivity: items,
      guilds: Object.values(closure_35)
    };
    entries = Object.entries(closure_16);
    items = [];
    const item = closure_15.forEach((arr) => {
      items = [...from(arr.values())];
      items.push.apply(items);
    });
    return obj;
  }
  getSelectedTeenId() {
    return c11;
  }
  getLinkedUsers() {
    return reduced;
  }
  getLinkTimestamp(arg0) {
    let tmp2 = null;
    if (null != reduced[arg0]) {
      let created_at = tmp.updated_at;
      if (created_at == null) {
        created_at = tmp.created_at;
      }
      tmp2 = created_at;
    }
    return tmp2;
  }
  getRangeStartTimestamp() {
    let extractTimestampResult = null;
    if (null != c12) {
      const obj = SnowflakeUtilsDefault;
      extractTimestampResult = obj.extractTimestamp(c12);
    }
    return extractTimestampResult;
  }
  getActionsForDisplayType(arg0) {
    let items;
    const value = closure_15.get(arg0);
    if (null != value) {
      const _Array = Array;
      items = Array.from(value.values());
    } else {
      items = [];
    }
    return items;
  }
  getTotalForDisplayType(item) {
    return closure_16[item];
  }
  getLinkCode() {
    return c17;
  }
  getLinkCodeExpiresAt() {
    return c18;
  }
  getGuild(arg0) {
    return closure_35[arg0];
  }
  getSelectedTab() {
    return ACTIVITY;
  }
  getStartId() {
    return c12;
  }
  getIsInitialized() {
    return c20;
  }
  getAreLinkedUsersProcessed() {
    return c14;
  }
  getUserCountry() {
    return c24;
  }
  isLoading() {
    return c21;
  }
  hasInitialLoadFailed() {
    return c22;
  }
  getTopUserActivities() {
    return topUserActivities;
  }
  getTopGuildActivities() {
    return topGuildActivities;
  }
  getTotalSpendAmount() {
    return totalSpendAmount;
  }
  getTotalSpendCurrency() {
    return totalSpendCurrency;
  }
  getTotalGiftValue() {
    let currency = null;
    let num = 0;
    let flag = false;
    const values = Object.values(closure_33);
    for (const item10014 of values) {
      let tmp3 = item10014;
      if (null != item10014.price) {
        if (null != currency) {
          if (tmp3.price.currency !== currency) {
            obj.return();
            return null;
          }
        }
        currency = tmp3.price.currency;
        num = num + tmp3.price.amount;
        flag = true;
      }
      continue;
    }
    let tmp10 = null;
    if (flag) {
      tmp10 = null;
      if (null != currency) {
        tmp10 = { amount: num, currency };
        const obj2 = { amount: num, currency };
      }
    }
    return tmp10;
  }
  getSpendingLimit() {
    return spendingLimit;
  }
  getMonthlyPurchases() {
    return monthlyPurchases;
  }
  getSubscriptionPurchasesAllowed() {
    return subscriptionPurchasesAllowed;
  }
  getPurchaseInfo(entity_id) {
    return closure_32[entity_id];
  }
  getGiftInfo(entity_id) {
    return closure_33[entity_id];
  }
  getAgeGroup() {
    return ageGroup;
  }
  canRefetch() {
    let tmp = null === c23;
    if (!tmp) {
      const obj = SnowflakeUtilsDefault;
      tmp = obj.age(c23) > metroRequire;
    }
    return tmp;
  }
  isCurrentUserInRestrictedHours() {
    const currentUser = UserStore.getCurrentUser();
    let flag;
    if (currentUser != null) {
      const restrictedSchedule = currentUser.restrictedSchedule;
      if (restrictedSchedule != null) {
        flag = restrictedSchedule.isInRestrictedHours();
      }
    }
    if (flag == null) {
      flag = false;
    }
    return flag;
  }
}
const prototype = FamilyCenterStore.prototype;
FamilyCenterStore.displayName = "FamilyCenterStore";
FamilyCenterStore.LATEST_SNAPSHOT_VERSION = 3;
let prototype1;
let obj = { CONNECTION_OPEN: handleConnectionOpen, CURRENT_USER_UPDATE: handleCurrentUserUpdate, CACHE_LOADED_LAZY, FAMILY_CENTER_INITIAL_LOAD: handleInitialLoad, FAMILY_CENTER_FETCH_START: handleFetchStart, FAMILY_CENTER_INITIAL_LOAD_FAILURE: handleInitialLoadFailure, FAMILY_CENTER_LINKED_USERS_FETCH_SUCCESS: handleLinkedUserFetch, FAMILY_CENTER_TEEN_ACTIVITY_FETCH_SUCCESS: handleTeenActivityFetch, FAMILY_CENTER_TEEN_ACTIVITY_FETCH_FAILURE: handleTeenActivityFetchFailure, FAMILY_CENTER_TEEN_ACTIVITY_MORE_FETCH_SUCCESS: handleTeenActivityMoreFetch, FAMILY_CENTER_REQUEST_LINK_SUCCESS: handleRequestLinkSuccess, FAMILY_CENTER_REQUEST_LINK_UPDATE_SUCCESS: handleUserLinkStatusUpdate, FAMILY_CENTER_REQUEST_LINK_REMOVE_SUCCESS: handleUserLinkRemove, FAMILY_CENTER_LINK_CODE_FETCH_SUCCESS: handleLinkCodeFetch, FAMILY_CENTER_HANDLE_TAB_SELECT: handleTabSelect, SET_LOCATION_METADATA: handleSetLocationMetadata, LOGOUT: reset };
class CACHE_LOADED_LAZY {
  constructor() {
    return closure_0.loadCache();
  }
}
prototype1 = new prototype(obj, tmp2, tmp, PURCHASES, pathname, _location2, handleConnectionOpen, CACHE_LOADED_LAZY, handleInitialLoad, handleFetchStart, handleInitialLoadFailure, handleLinkedUserFetch);
let result = size.fileFinishedImporting("modules/parent_tools/FamilyCenterStore.tsx");

export default prototype1;
