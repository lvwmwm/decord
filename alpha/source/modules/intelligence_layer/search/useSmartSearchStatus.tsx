// Module ID: 20054
// Function ID: 20055
// Name: useSmartSearchStatus
// Dependencies: [12397, 504, 12398, 12396, 2]
// Exports: useSmartSearchStatus

// Module 20054 (useSmartSearchStatus)
import SmartSearchUtils from "SmartSearchUtils" /* 12396 */;
import SmartSearchTypes from "SmartSearchTypes" /* 12398 */;
import SmartSearchResultsStore from "SmartSearchResultsStore" /* 12397 */;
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
