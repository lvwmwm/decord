// Module ID: 19859
// Function ID: 19860
// Name: useSmartSearchStatus
// Dependencies: [12045, 504, 12046, 12044, 2]
// Exports: useSmartSearchStatus

// Module 19859 (useSmartSearchStatus)
import SmartSearchUtils from "SmartSearchUtils" /* 12044 */;
import SmartSearchTypes from "SmartSearchTypes" /* 12046 */;
import SmartSearchResultsStore from "SmartSearchResultsStore" /* 12045 */;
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
