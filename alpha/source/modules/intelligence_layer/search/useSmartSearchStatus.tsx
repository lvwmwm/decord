// Module ID: 20116
// Function ID: 20117
// Name: useSmartSearchStatus
// Dependencies: [12607, 504, 12608, 12606, 2]
// Exports: useSmartSearchStatus

// Module 20116 (useSmartSearchStatus)
import SmartSearchUtils from "SmartSearchUtils" /* 12606 */;
import SmartSearchTypes from "SmartSearchTypes" /* 12608 */;
import SmartSearchResultsStore from "SmartSearchResultsStore" /* 12607 */;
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
