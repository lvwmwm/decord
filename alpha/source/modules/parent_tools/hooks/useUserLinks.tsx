// Module ID: 8415
// Function ID: 8416
// Name: useUserLinks
// Dependencies: [19, 1391, 8416, 8417, 563, 8479, 8480, 8482, 8483, 2]
// Exports: getActiveLinkUserIds, useAcceptedRequestsCount, useActiveLinkUserIds, useActiveLinkUsers, useActivityWindowTimeStamp, useHasActiveLinks, useHasActiveParentLinks, useHasActiveTeenLinks, useHasMaxConnections, useLinkTimestampText, usePendingRequestCount, useRequiresParentalConsent, useUserIdsForLinkStatus, useUserQRLinkUrl, useUsersForLinkStatus

// Module 8415 (useUserLinks)
import useStateFromStores from "useStateFromStores" /* 563 */;
import useIsInAdultAgeGroupDefault from "useIsInAdultAgeGroup" /* 8479 */;
import useSubscriptionParentalConsentEnabledDefault from "useSubscriptionParentalConsentEnabled" /* 8480 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1391 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8416 */;
import FamilyCenterConstants from "FamilyCenterConstants" /* 8417 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, importDefault;

let c10;
let c9;
let closure_12;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let unpackModuleId;
const f96321 = () => linkedUsers.getLinkedUsers();
const f96323 = () => {
  let user;
  return closure_0.map((item) => user.getUser(item));
};
const f96324 = (item) => null != item;
const f96325 = () => linkedUsers.getLinkedUsers();
({ ACCEPTED_LINK_REQUEST_TIMESTAMP_FORMATTER: metroRequire, FAMILY_CENTER_REQUEST_QR_CODE_URL: metroImportDefault, MAX_PARENT_TO_TEEN_ACTIVE_CONNECTIONS: metroImportAll, MAX_TEEN_TO_PARENT_ACTIVE_CONNECTIONS: c9, PENDING_LINK_REQUEST_TIMESTAMP_FORMATTER: c10, UserLinkStatus: unpackModuleId, UserLinkType: closure_12 } = FamilyCenterConstants);
let result = size.fileFinishedImporting("modules/parent_tools/hooks/useUserLinks.tsx");

export function useUserIdsForLinkStatus(arg0) {
  let closure_0;
  _require = arg0;
  const items = [FamilyCenterStore];
  const obj = require("useStateFromStores");
  const stateFromStores = obj.useStateFromStores(items, f96321);
  const items1 = [stateFromStores, arg0];
  return react.useMemo(() => {
    const values = Object.values(stateFromStores);
    const found = values.filter((link_status) => null != link_status && link_status.link_status === ACTIVE);
    const sorted = found.sort((updated_at, updated_at2) => {
      const date = new Date(updated_at.updated_at);
      const time = date.getTime();
      const date1 = new Date(updated_at2.updated_at);
      return time - date1.getTime();
    });
    const mapped = sorted.map((user_id) => user_id.user_id);
    return mapped.filter((item) => null != item);
  }, items1);
}
export function useUsersForLinkStatus(PENDING) {
  let closure_0;
  _require = PENDING;
  const items = [FamilyCenterStore];
  const obj = require("useStateFromStores");
  const stateFromStores = obj.useStateFromStores(items, f96321);
  const items1 = [stateFromStores, PENDING];
  _require = react.useMemo(() => {
    const values = Object.values(stateFromStores);
    const found = values.filter((link_status) => null != link_status && link_status.link_status === ACTIVE);
    const sorted = found.sort((updated_at, updated_at2) => {
      const date = new Date(updated_at.updated_at);
      const time = date.getTime();
      const date1 = new Date(updated_at2.updated_at);
      return time - date1.getTime();
    });
    const mapped = sorted.map((user_id) => user_id.user_id);
    return mapped.filter((item) => null != item);
  }, items1);
  const items2 = [UserStore];
  const obj2 = require("useStateFromStores");
  const stateFromStoresArray = obj2.useStateFromStoresArray(items2, f96323);
  return stateFromStoresArray.filter(f96324);
}
export function useActiveLinkUserIds() {
  const ACTIVE = constants.ACTIVE;
  const items = [FamilyCenterStore];
  const obj = ACTIVE(563);
  const stateFromStores = obj.useStateFromStores(items, f96321);
  const items1 = [stateFromStores, ACTIVE];
  return react.useMemo(() => {
    const values = Object.values(stateFromStores);
    const found = values.filter((link_status) => null != link_status && link_status.link_status === ACTIVE);
    const sorted = found.sort((updated_at, updated_at2) => {
      const date = new Date(updated_at.updated_at);
      const time = date.getTime();
      const date1 = new Date(updated_at2.updated_at);
      return time - date1.getTime();
    });
    const mapped = sorted.map((user_id) => user_id.user_id);
    return mapped.filter((item) => null != item);
  }, items1);
}
export function getActiveLinkUserIds() {
  const values = Object.values(FamilyCenterStore.getLinkedUsers());
  const found = values.filter((link_status) => null != link_status && link_status.link_status === constants.ACTIVE);
  const sorted = found.sort((updated_at, updated_at2) => {
    const date = new Date(updated_at.updated_at);
    const time = date.getTime();
    const date1 = new Date(updated_at2.updated_at);
    return time - date1.getTime();
  });
  const mapped = sorted.map((user_id) => user_id.user_id);
  return mapped.filter((item) => null != item);
}
export function useActiveLinkUsers() {
  let closure_0;
  const ACTIVE = constants.ACTIVE;
  _require = undefined;
  const items = [FamilyCenterStore];
  const obj = require("useStateFromStores");
  const stateFromStores = obj.useStateFromStores(items, f96321);
  const items1 = [stateFromStores, ACTIVE];
  _require = react.useMemo(() => {
    const values = Object.values(stateFromStores);
    const found = values.filter((link_status) => null != link_status && link_status.link_status === ACTIVE);
    const sorted = found.sort((updated_at, updated_at2) => {
      const date = new Date(updated_at.updated_at);
      const time = date.getTime();
      const date1 = new Date(updated_at2.updated_at);
      return time - date1.getTime();
    });
    const mapped = sorted.map((user_id) => user_id.user_id);
    return mapped.filter((item) => null != item);
  }, items1);
  const items2 = [UserStore];
  const obj2 = require("useStateFromStores");
  const stateFromStoresArray = obj2.useStateFromStoresArray(items2, f96323);
  return stateFromStoresArray.filter(f96324);
}
export function useHasActiveLinks() {
  const ACTIVE = constants.ACTIVE;
  const items = [FamilyCenterStore];
  const obj = ACTIVE(563);
  const stateFromStores = obj.useStateFromStores(items, f96321);
  const items1 = [stateFromStores, ACTIVE];
  return react.useMemo(() => {
    const values = Object.values(stateFromStores);
    const found = values.filter((link_status) => null != link_status && link_status.link_status === ACTIVE);
    const sorted = found.sort((updated_at, updated_at2) => {
      const date = new Date(updated_at.updated_at);
      const time = date.getTime();
      const date1 = new Date(updated_at2.updated_at);
      return time - date1.getTime();
    });
    const mapped = sorted.map((user_id) => user_id.user_id);
    return mapped.filter((item) => null != item);
  }, items1).length > 0;
}
export function useHasActiveParentLinks() {
  let linkedUsers;
  let stateFromStores;
  const items = [FamilyCenterStore];
  const obj = stateFromStores(563);
  stateFromStores = obj.useStateFromStores(items, () => linkedUsers.getLinkedUsers());
  const items1 = [stateFromStores];
  return react.useMemo(() => {
    let constants2;
    const values = Object.values(stateFromStores);
    return values.some((link_status) => null != link_status && link_status.link_status === constants.ACTIVE && link_status.link_type === constants2.PARENT);
  }, items1);
}
export function useHasActiveTeenLinks() {
  let stateFromStores;
  const items = [FamilyCenterStore];
  const obj = stateFromStores(563);
  stateFromStores = obj.useStateFromStores(items, f96325);
  const items1 = [stateFromStores];
  return react.useMemo(() => {
    let constants2;
    const values = Object.values(stateFromStores);
    return values.some((link_status) => null != link_status && link_status.link_status === constants.ACTIVE && link_status.link_type === constants2.CHILD);
  }, items1);
}
export function useUserQRLinkUrl() {
  let currentUser;
  let linkCode;
  const items = [FamilyCenterStore];
  const obj = useStateFromStores;
  const stateFromStores = obj.useStateFromStores(items, () => linkCode.getLinkCode());
  const items1 = [UserStore];
  const obj2 = useStateFromStores;
  const stateFromStores1 = obj2.useStateFromStores(items1, () => currentUser.getCurrentUser());
  let tmp3 = null;
  if (null != stateFromStores) {
    tmp3 = null;
    if (null != stateFromStores1) {
      tmp3 = metroImportDefault(stateFromStores1.id, stateFromStores);
    }
  }
  return tmp3;
}
export function useHasMaxConnections() {
  let linkedUsers;
  let stateFromStores;
  const tmp = useIsInAdultAgeGroupDefault();
  const items = [FamilyCenterStore];
  const obj = stateFromStores(563);
  stateFromStores = obj.useStateFromStores(items, f96325);
  const items1 = [stateFromStores];
  const ACTIVE = constants.ACTIVE;
  const memo = react.useMemo(() => {
    let constants2;
    const values = Object.values(stateFromStores);
    return values.some((link_status) => null != link_status && link_status.link_status === constants.ACTIVE && link_status.link_type === constants2.CHILD);
  }, items1);
  const items2 = [FamilyCenterStore];
  const obj2 = stateFromStores(563);
  const stateFromStores1 = obj2.useStateFromStores(items2, f96321);
  const items3 = [stateFromStores1, ACTIVE];
  if (!tmp) {
    let tmp5;
    if (!memo) {
      tmp5 = closure_9;
    }
    return arr5.length >= tmp5;
  }
  tmp5 = closure_8;
}
export function usePendingRequestCount() {
  let currentUser;
  let linkedUsers;
  let stateFromStores;
  const items = [UserStore];
  const obj = stateFromStores(563);
  stateFromStores = obj.useStateFromStores(items, () => currentUser.getCurrentUser());
  stateFromStores(563);
  [][0] = FamilyCenterStore;
  let num = 0;
  if (null != stateFromStores) {
    const _Object = Object;
    const values = Object.values(tmp3);
    num = values.filter((link_status) => null != link_status && link_status.link_status === unpackModuleId.PENDING && stateFromStores.id !== link_status.requestor_id).length;
  }
  return num;
}
export function useRequiresParentalConsent(id) {
  let linkedUsers;
  const items = [FamilyCenterStore];
  let tmp = null != id;
  const obj = useStateFromStores;
  if (tmp) {
    const tmp2 = obj.useStateFromStores(items, () => linkedUsers.getLinkedUsers())[id];
    let flag;
    if (tmp2 != null) {
      flag = tmp2.teen_requires_parental_consent;
    }
    if (flag == null) {
      flag = false;
    }
    tmp = flag;
  }
  return tmp;
}
export function useAcceptedRequestsCount() {
  let linkedUsers;
  const ACTIVE = constants.ACTIVE;
  const items = [FamilyCenterStore];
  const obj = ACTIVE(563);
  const stateFromStores = obj.useStateFromStores(items, f96321);
  const items1 = [stateFromStores, ACTIVE];
  return react.useMemo(() => {
    const values = Object.values(stateFromStores);
    const found = values.filter((link_status) => null != link_status && link_status.link_status === ACTIVE);
    const sorted = found.sort((updated_at, updated_at2) => {
      const date = new Date(updated_at.updated_at);
      const time = date.getTime();
      const date1 = new Date(updated_at2.updated_at);
      return time - date1.getTime();
    });
    const mapped = sorted.map((user_id) => user_id.user_id);
    return mapped.filter((item) => null != item);
  }, items1).length;
}
export function useActivityWindowTimeStamp(activityWindowTimestampFormatter) {
  let closure_1;
  _require = activityWindowTimestampFormatter;
  const tmp2 = useSubscriptionParentalConsentEnabledDefault();
  const obj = require("useSelectedTeen");
  importDefault = obj.useSelectedTeenId();
  const items = [FamilyCenterStore];
  const obj2 = require("useStateFromStores");
  const stateFromStores = obj2.useStateFromStores(items, () => {
    let rangeStartTimestamp = null;
    if (null != closure_1) {
      rangeStartTimestamp = FamilyCenterStore.getRangeStartTimestamp();
    }
    return rangeStartTimestamp;
  });
  let result = null;
  if (null != stateFromStores) {
    const _Date = Date;
    const self = this;
    const self2 = this;
    const formatUserActivityTimestamp = require("FamilyCenterUtils").formatUserActivityTimestamp;
    require("FamilyCenterUtils");
    let num = 7;
    const date = new Date(stateFromStores);
    const time = date.getTime();
    if (tmp2) {
      num = tmp3(8483).ACTIVITY_WINDOW_DAYS;
    }
    result = formatUserActivityTimestamp(time, () => activityWindowTimestampFormatter, num);
  }
  return result;
}
export function useLinkTimestampText(id, status) {
  _require = id;
  const items = [FamilyCenterStore];
  const obj = require("useStateFromStores");
  const stateFromStores = obj.useStateFromStores(items, () => FamilyCenterStore.getLinkTimestamp(id));
  let formatLinkTimestampResult = null;
  const tmp = _require;
  if (null != stateFromStores) {
    const _Date = Date;
    const tmpResult = tmp(8483);
    formatLinkTimestampResult = tmpResult.formatLinkTimestamp(Date.parse(stateFromStores), status === constants.PENDING ? closure_10 : closure_6);
  }
  return formatLinkTimestampResult;
}
