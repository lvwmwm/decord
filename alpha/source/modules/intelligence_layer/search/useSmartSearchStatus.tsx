// Module ID: 19828
// Function ID: 19829
// Name: useSmartSearchStatus
// Dependencies: [12034, 504, 12035, 12033, 2]
// Exports: useSmartSearchStatus

// Module 19828 (useSmartSearchStatus)
import SmartSearchUtils from "SmartSearchUtils" /* 12033 */;
import SmartSearchTypes from "SmartSearchTypes" /* 12035 */;
import SmartSearchResultsStore from "SmartSearchResultsStore" /* 12034 */;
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
