// Module ID: 19700
// Function ID: 19701
// Name: smartSearchViewabilityConfig
// Dependencies: [13330, 9111, 13357, 13351, 2]

// Module 19700 (smartSearchViewabilityConfig)
import SearchConstants from "SearchConstants" /* 9111 */;
import SmartSearchConstants from "SmartSearchConstants" /* 13330 */;
import SearchSessionAnalyticsManagerDefault from "SearchSessionAnalyticsManager" /* 13351 */;
import SmartSearchAnalyticsManagerDefault from "SmartSearchAnalyticsManager" /* 13357 */;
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
