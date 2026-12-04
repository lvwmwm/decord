// Module ID: 19678
// Function ID: 19679
// Name: smartSearchViewabilityConfig
// Dependencies: [13111, 9061, 13137, 13132, 2]

// Module 19678 (smartSearchViewabilityConfig)
import SearchConstants from "SearchConstants" /* 9061 */;
import SmartSearchConstants from "SmartSearchConstants" /* 13111 */;
import SearchSessionAnalyticsManagerDefault from "SearchSessionAnalyticsManager" /* 13132 */;
import SmartSearchAnalyticsManagerDefault from "SmartSearchAnalyticsManager" /* 13137 */;
import size from "module_2" /* 2 */;

const SMART_SEARCH_VIEWABILITY_THRESHOLD_PERCENT = SmartSearchConstants.SMART_SEARCH_VIEWABILITY_THRESHOLD_PERCENT;
const SearchListItemTypes = SearchConstants.SearchListItemTypes;
let obj = {
  viewabilityConfig: { viewAreaCoveragePercentThreshold: SMART_SEARCH_VIEWABILITY_THRESHOLD_PERCENT, waitForInteraction: false },
  onViewableItemsChanged(viewableItems) {
    viewableItems = viewableItems.viewableItems;
    const someResult = viewableItems.some((item) => item.item.type === constants.SMART_SEARCH);
    const obj = SmartSearchAnalyticsManagerDefault;
    obj.setIsRowViewable(someResult, SearchSessionAnalyticsManagerDefault);
  }
};
const items = [obj];
const result = size.fileFinishedImporting("modules/intelligence_layer/search/native/smartSearchViewabilityConfig.tsx");

export const smartSearchViewabilityConfig = items;
