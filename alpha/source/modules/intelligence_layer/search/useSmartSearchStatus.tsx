// Module ID: 19578
// Function ID: 19579
// Name: useSmartSearchStatus
// Dependencies: [13114, 504, 13115, 13113, 2]
// Exports: useSmartSearchStatus

// Module 19578 (useSmartSearchStatus)
import SmartSearchUtils from "SmartSearchUtils" /* 13113 */;
import SmartSearchTypes from "SmartSearchTypes" /* 13115 */;
import SmartSearchResultsStore from "SmartSearchResultsStore" /* 13114 */;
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
