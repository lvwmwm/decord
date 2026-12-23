// Module ID: 20031
// Function ID: 20032
// Name: useSmartSearchStatus
// Dependencies: [12387, 504, 12388, 12386, 2]
// Exports: useSmartSearchStatus

// Module 20031 (useSmartSearchStatus)
import SmartSearchUtils from "SmartSearchUtils" /* 12386 */;
import SmartSearchTypes from "SmartSearchTypes" /* 12388 */;
import SmartSearchResultsStore from "SmartSearchResultsStore" /* 12387 */;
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
