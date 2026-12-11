// Module ID: 19605
// Function ID: 19606
// Name: smartSearchViewabilityConfig
// Dependencies: [13292, 9095, 13318, 13313, 2]

// Module 19605 (smartSearchViewabilityConfig)
import SearchConstants from "SearchConstants" /* 9095 */;
import SmartSearchConstants from "SmartSearchConstants" /* 13292 */;
import SearchSessionAnalyticsManagerDefault from "SearchSessionAnalyticsManager" /* 13313 */;
import SmartSearchAnalyticsManagerDefault from "SmartSearchAnalyticsManager" /* 13318 */;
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
