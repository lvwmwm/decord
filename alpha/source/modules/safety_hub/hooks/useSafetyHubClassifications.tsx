// Module ID: 12499
// Function ID: 12500
// Name: useSafetyHubClassifications
// Dependencies: [19, 8025, 7999, 504, 11, 7998, 8000, 12500, 2]
// Exports: useActiveSafetyHubClassifications, useExpiredSafetyHubClassifications, useSafetyHubAppealSignal, useSafetyHubClassification, useSafetyHubClassifications

// Module 12499 (useSafetyHubClassifications)
import SnowflakeUtilsDefault from "SnowflakeUtils" /* 11 */;
import get_initialized from "get initialized" /* 504 */;
import SafetyHubConstants from "SafetyHubConstants" /* 7999 */;
import SafetyHubActionCreatorsAll from "SafetyHubActionCreators" /* 12500 */;
import react from "react" /* 19 */;
import SafetyHubStore from "SafetyHubStore" /* 8025 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f103838 = () => classifications.getClassifications();
const f103839 = (id, id2) => {
  const obj = SnowflakeUtilsDefault;
  const extractTimestampResult = obj.extractTimestamp(id2.id);
  const obj2 = SnowflakeUtilsDefault;
  return extractTimestampResult - obj2.extractTimestamp(id.id);
};
const ViolationType = SafetyHubConstants.ViolationType;
const result = size.fileFinishedImporting("modules/safety_hub/hooks/useSafetyHubClassifications.tsx");

export function useSafetyHubClassifications() {
  const items = [SafetyHubStore];
  const obj = get_initialized;
  const stateFromStoresArray = obj.useStateFromStoresArray(items, f103838);
  return stateFromStoresArray.sort(f103839);
}
export function useSafetyHubClassification(stateFromStores) {
  let USER;
  _require = stateFromStores;
  let tmp = _require;
  let tmp2 = dependencyMap;
  let obj = require("get initialized");
  const items = [SafetyHubStore];
  stateFromStores = obj.useStateFromStores(items, () => {
    let classification = null;
    if (null != stateFromStores) {
      classification = SafetyHubStore.getClassification(tmp);
    }
    return classification;
  });
  const items1 = [SafetyHubStore];
  const obj2 = require("get initialized");
  const stateFromStores1 = obj2.useStateFromStores(items1, () => {
    let classificationRequestState;
    if (null != stateFromStores) {
      classificationRequestState = SafetyHubStore.getClassificationRequestState(tmp);
    }
    return classificationRequestState;
  });
  const items2 = [SafetyHubStore];
  const obj3 = require("get initialized");
  const stateFromStores2 = obj3.useStateFromStores(items2, () => SafetyHubStore.getIsDsaEligible());
  const items3 = [SafetyHubStore];
  const obj4 = require("get initialized");
  let stateFromStores3 = obj4.useStateFromStores(items3, () => SafetyHubStore.getIsAppealEligible());
  const obj5 = require("SafetyHubUtils");
  if (obj5.isGuildClassification(stateFromStores)) {
    let GUILD_MEMBER;
    let member_type;
    if (stateFromStores != null) {
      const guild_metadata = stateFromStores.guild_metadata;
      if (guild_metadata != null) {
        member_type = guild_metadata.member_type;
      }
    }
    if (member_type === tmp(8000).MemberType.OWNER) {
      GUILD_MEMBER = ViolationType.GUILD_OWNER;
    } else {
      GUILD_MEMBER = ViolationType.GUILD_MEMBER;
    }
    USER = GUILD_MEMBER;
  } else {
    USER = ViolationType.USER;
  }
  const items4 = [stateFromStores, stateFromStores, stateFromStores1];
  const effect = react.useEffect(() => {
    let tmp2 = null != closure_0;
    const tmp = closure_0;
    if (tmp2) {
      tmp2 = undefined === stateFromStores;
    }
    if (tmp2) {
      tmp2 = null == stateFromStores1;
    }
    if (tmp2) {
      const obj = SafetyHubActionCreatorsAll;
      const safetyHubDataForClassification = obj.getSafetyHubDataForClassification(tmp);
    }
  }, items4);
  const obj6 = { classification: stateFromStores, classificationRequestState: stateFromStores1, isDsaEligible: stateFromStores2, isAppealEligible: stateFromStores3, violationType: USER };
  if (stateFromStores3) {
    stateFromStores3 = null != stateFromStores;
  }
  if (stateFromStores3) {
    stateFromStores3 = null == stateFromStores.appeal_status;
  }
  return obj6;
}
export function useActiveSafetyHubClassifications() {
  const items = [SafetyHubStore];
  const obj = get_initialized;
  const stateFromStoresArray = obj.useStateFromStoresArray(items, f103838);
  const sorted = stateFromStoresArray.sort(f103839);
  let date = new Date();
  return sorted.filter((max_expiration_time) => {
    date = new Date(max_expiration_time.max_expiration_time);
    return date > date;
  });
}
export function useExpiredSafetyHubClassifications() {
  let classifications;
  let obj = get_initialized;
  const items = [SafetyHubStore];
  const stateFromStoresArray = obj.useStateFromStoresArray(items, f103838);
  const sorted = stateFromStoresArray.sort(f103839);
  let date = new Date();
  return sorted.filter((max_expiration_time) => {
    date = new Date(max_expiration_time.max_expiration_time);
    return date <= date;
  });
}
export function useSafetyHubAppealSignal() {
  let appealSignal;
  const items = [SafetyHubStore];
  const obj = get_initialized;
  return obj.useStateFromStores(items, () => appealSignal.getAppealSignal());
}
