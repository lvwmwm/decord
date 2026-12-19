// Module ID: 19902
// Function ID: 19903
// Name: smartSearchViewabilityConfig
// Dependencies: [12226, 9188, 12254, 12247, 2]

// Module 19902 (smartSearchViewabilityConfig)
import SearchConstants from "SearchConstants" /* 9188 */;
import SmartSearchConstants from "SmartSearchConstants" /* 12226 */;
import SearchSessionAnalyticsManagerDefault from "SearchSessionAnalyticsManager" /* 12247 */;
import SmartSearchAnalyticsManagerDefault from "SmartSearchAnalyticsManager" /* 12254 */;
import size from "module_2" /* 2 */;

const SMART_SEARCH_VIEWABILITY_THRESHOLD_PERCENT = SmartSearchConstants.SMART_SEARCH_VIEWABILITY_THRESHOLD_PERCENT;
const SearchListItemTypes = SearchConstants.SearchListItemTypes;
let obj = {
  viewabilityConfig: { viewAreaCoveragePercentThreshold: SMART_SEARCH_VIEWABILITY_THRESHOLD_PERCENT, waitForInteraction: false },
  onViewableItemsChanged(viewableItems) {
    let constants;
    viewableItems = viewableItems.viewableItems;
    const someResult = viewableItems.some((item) => item.item.type === constants.SMART_SEARCH);
    const obj = SmartSearchAnalyticsManagerDefault;
    obj.setIsRowViewable(someResult, SearchSessionAnalyticsManagerDefault);
  }
};
const items = [obj];
const result = size.fileFinishedImporting("modules/intelligence_layer/search/native/smartSearchViewabilityConfig.tsx");

export const smartSearchViewabilityConfig = items;
