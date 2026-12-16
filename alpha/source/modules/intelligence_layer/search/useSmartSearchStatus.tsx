// Module ID: 19823
// Function ID: 19824
// Name: useSmartSearchStatus
// Dependencies: [12032, 504, 12033, 12031, 2]
// Exports: useSmartSearchStatus

// Module 19823 (useSmartSearchStatus)
import SmartSearchUtils from "SmartSearchUtils" /* 12031 */;
import SmartSearchTypes from "SmartSearchTypes" /* 12033 */;
import SmartSearchResultsStore from "SmartSearchResultsStore" /* 12032 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/intelligence_layer/search/useSmartSearchStatus.tsx");

export function useSmartSearchStatus(memo) {
  _require = memo;
  let obj = require("get initialized");
  const items = [SmartSearchResultsStore];
  const items1 = [memo];
  return obj.useStateFromStoresObject(items, () => {
    let NOT_QUALIFIED;
    if (null == memo) {
      NOT_QUALIFIED = SmartSearchTypes.SmartSearchStatus.NOT_QUALIFIED;
    } else {
      const obj = SmartSearchUtils;
      NOT_QUALIFIED = obj.getSmartSearchStatus(tmp, SmartSearchResultsStore);
    }
    return NOT_QUALIFIED;
  }, items1);
}
