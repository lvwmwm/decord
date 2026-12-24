// Module ID: 8402
// Function ID: 8403
// Name: AppStoreAgeSignalCache
// Dependencies: [1392, 1382, 8403, 8406, 510, 1245, 2]
// Exports: isAgeSignalCached, recordAgeSignalSubmitted

// Module 8402 (AppStoreAgeSignalCache)
import Storage2 from "Storage" /* 510 */;
import SentryUtilsDefault from "SentryUtils" /* 1245 */;
import react_native from "react-native" /* 1382 */;
import u8 from "u8" /* 8403 */;
import SHA256 from "SHA256" /* 8406 */;
import UserStore from "UserStore" /* 1392 */;
import size from "module_2" /* 2 */;

function getAppVersion() {
  const obj = react_native;
  return obj.getConstants().Version;
}
function storageKey() {
  const currentUser = UserStore.getCurrentUser();
  let id;
  if (currentUser != null) {
    id = currentUser.id;
  }
  let combined = null;
  if (null != id) {
    const _HermesInternal = HermesInternal;
    combined = "AppStoreAgeSignalLastSubmitted_" + id;
  }
  return combined;
}
function hashAgeSignal(ageUpper) {
  let ageLower;
  const items = [, , , , , , ];
  ({ platform: arr[0], ageLower } = ageUpper);
  if (ageLower == null) {
    ageLower = "";
  }
  items[1] = ageLower;
  let str = ageUpper.ageUpper;
  if (str == null) {
    str = "";
  }
  items[2] = str;
  let str2 = ageUpper.appleVerifiedMethod;
  if (str2 == null) {
    str2 = "";
  }
  items[3] = str2;
  let str3 = ageUpper.googleAgeSignalsStatus;
  if (str3 == null) {
    str3 = "";
  }
  items[4] = str3;
  let str4 = ageUpper.googleAgeRangeSource;
  if (str4 == null) {
    str4 = "";
  }
  items[5] = str4;
  let str5 = ageUpper.googleInstallId;
  if (str5 == null) {
    str5 = "";
  }
  items[6] = str5;
  const joined = items.join("|");
  const bytesToHex = u8.bytesToHex;
  u8;
  const sha256 = SHA256.sha256;
  SHA256;
  const obj = u8;
  return bytesToHex(sha256(obj.utf8ToBytes(joined)));
}
const set = new Set(["no_change", "stronger_verification", "underage_banned", "no_age_signal", "auto_collected_outside_mandate"]);
let result = size.fileFinishedImporting("modules/age_assurance/native/AppStoreAgeSignalCache.tsx");

export { hashAgeSignal };
export function isAgeSignalCached(value) {
  const currentUser = UserStore.getCurrentUser();
  let id;
  if (currentUser != null) {
    id = currentUser.id;
  }
  let combined = null;
  if (null != id) {
    const _HermesInternal = HermesInternal;
    combined = "AppStoreAgeSignalLastSubmitted_" + id;
  }
  if (null == combined) {
    return false;
  } else {
    const Storage = Storage2.Storage;
    value = Storage.get(combined);
    let tmp8 = null != value;
    const tmp5 = require;
    if (tmp8) {
      const appVersion = value.appVersion;
      const tmp5Result = tmp5(1382);
      tmp8 = appVersion === tmp5Result.getConstants().Version;
    }
    if (tmp8) {
      tmp8 = value.hash === hashAgeSignal(value);
    }
    return tmp8;
  }
}
export function recordAgeSignalSubmitted(ageUpper, value) {
  function isHandledByServer(reason) {
    reason = reason.reason;
    let tmp = "accepted" === reason.result;
    if (!tmp) {
      const hasItem = null != reason && set.has(reason);
      tmp = hasItem;
    }
    return tmp;
  }
  if (isHandledByServer(value)) {
    let tmp = storageKey;
    const tmp2 = storageKey();
    if (null != tmp2) {
      try {
        const obj = { hash: hashAgeSignal(ageUpper), appVersion: getAppVersion() };
        const Storage = Storage2.Storage;
        const result = Storage.set(tmp2, obj);
      } catch (tmp10) {
        const obj3 = { tags: { source: "app_store_age_signal_cache", step: "record" } };
        const obj2 = SentryUtilsDefault;
        obj2.captureException(tmp10, obj3);
      }
    }
  }
}
