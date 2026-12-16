// Module ID: 18232
// Function ID: 18233
// Name: useSecureFramesUserVerifiedKeys
// Dependencies: [9412, 504, 12, 2]
// Exports: useSecureFramesUserVerifiedKeys

// Module 18232 (useSecureFramesUserVerifiedKeys)
import _modDef12 from "module_12" /* 12 */;
import VerifiedKeyStore from "VerifiedKeyStore" /* 9412 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/rtc/hooks/useSecureFramesUserVerifiedKeys.tsx");

export function useSecureFramesUserVerifiedKeys(userId) {
  _require = userId;
  const items = [VerifiedKeyStore];
  const obj = require("get initialized");
  return obj.useStateFromStoresArray(items, () => {
    const tmp = _modDef12;
    const tmpResult = tmp(VerifiedKeyStore.getUserVerifiedKeys(userId));
    const entries = tmpResult.entries();
    const mapped = entries.map((item) => {
      let tmp;
      let tmp2;
      [tmp, tmp2] = item;
      return { verifiedKey, timestamp };
    });
    const iter = mapped.sortBy((timestamp) => -1 * timestamp.timestamp);
    return iter.value();
  });
}
