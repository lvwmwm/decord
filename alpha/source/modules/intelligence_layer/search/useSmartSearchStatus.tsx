// Module ID: 18968
// Function ID: 18969
// Name: useSmartSearchStatus
// Dependencies: [13299, 504, 13300, 13298, 2]
// Exports: useSmartSearchStatus

// Module 18968 (useSmartSearchStatus)
import SmartSearchUtils from "SmartSearchUtils" /* 13298 */;
import SmartSearchTypes from "SmartSearchTypes" /* 13300 */;
import SmartSearchResultsStore from "SmartSearchResultsStore" /* 13299 */;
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
