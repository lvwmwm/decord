// Module ID: 19461
// Function ID: 19462
// Name: search/useSuggestedSearches
// Dependencies: [13248, 13249, 13272, 504, 2]
// Exports: useSuggestedSearches

// Module 19461 (search/useSuggestedSearches)
import SuggestedSearchStore2 from "SuggestedSearchStore" /* 13248 */;
import SmartSearchConstants from "SmartSearchConstants" /* 13249 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const SuggestedSearchStore = SuggestedSearchStore2;
let _require;

const EMPTY_SUGGESTED_SEARCHES = SuggestedSearchStore2.EMPTY_SUGGESTED_SEARCHES;
let closure_4 = SmartSearchConstants.SUGGESTED_SEARCHES_WINDOW_SIZE;
let result = size.fileFinishedImporting("modules/intelligence_layer/search/useSuggestedSearches.tsx");

export function useSuggestedSearches(guildId, windowSize) {
  let items;
  let items1;
  let items2;
  let items3;
  let tmpResult;
  let tmpResult2;
  _require = guildId;
  windowSize = windowSize.windowSize;
  const source = windowSize.source;
  if (windowSize === undefined) {
    windowSize = closure_4;
  }
  let isNlpSearchEnabled;
  let tmp = _require;
  let tmp2 = windowSize;
  guildId = undefined;
  const useIsNlpSearchEnabled = require("SmartSearchExperiments").useIsNlpSearchEnabled;
  const tmp3 = require("SmartSearchExperiments");
  if (guildId != null) {
    guildId = guildId.guildId;
  }
  isNlpSearchEnabled = useIsNlpSearchEnabled(guildId, source);
  const obj = {
    suggestedSearches: tmpResult.useStateFromStoresArray(items, () => {
      if (null != guildId) {
        let nextSuggestions;
        const tmp2 = isNlpSearchEnabled;
        if (tmp2) {
          nextSuggestions = SuggestedSearchStore.getNextSuggestions(tmp, windowSize);
        }
        return nextSuggestions;
      }
      nextSuggestions = EMPTY_SUGGESTED_SEARCHES;
    }, items1),
    isLoadingSuggestedSearches: tmpResult2.useStateFromStores(items2, () => {
      let tmp2 = null == guildId;
      const tmp = guildId;
      if (!tmp2) {
        tmp2 = !isNlpSearchEnabled;
      }
      const result = !tmp2 && SuggestedSearchStore.isLoadingSuggestedSearches(tmp);
      return result;
    }, items3)
  };
  items = [isNlpSearchEnabled];
  items1 = [guildId, isNlpSearchEnabled, windowSize];
  items2 = [isNlpSearchEnabled];
  items3 = [guildId, isNlpSearchEnabled];
  tmpResult = tmp(tmp2[3]);
  tmpResult2 = tmp(tmp2[3]);
  return obj;
}
