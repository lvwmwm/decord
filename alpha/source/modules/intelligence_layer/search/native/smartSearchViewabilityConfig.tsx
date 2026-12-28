// Module ID: 20055
// Function ID: 20056
// Name: smartSearchViewabilityConfig
// Dependencies: [12395, 9308, 12423, 12416, 2]

// Module 20055 (smartSearchViewabilityConfig)
import SearchConstants from "SearchConstants" /* 9308 */;
import SmartSearchConstants from "SmartSearchConstants" /* 12395 */;
import SearchSessionAnalyticsManagerDefault from "SearchSessionAnalyticsManager" /* 12416 */;
import SmartSearchAnalyticsManagerDefault from "SmartSearchAnalyticsManager" /* 12423 */;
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
