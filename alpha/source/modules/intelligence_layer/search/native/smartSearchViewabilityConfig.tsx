// Module ID: 19679
// Function ID: 19680
// Name: smartSearchViewabilityConfig
// Dependencies: [13112, 9062, 13138, 13133, 2]

// Module 19679 (smartSearchViewabilityConfig)
import SearchConstants from "SearchConstants" /* 9062 */;
import SmartSearchConstants from "SmartSearchConstants" /* 13112 */;
import SearchSessionAnalyticsManagerDefault from "SearchSessionAnalyticsManager" /* 13133 */;
import SmartSearchAnalyticsManagerDefault from "SmartSearchAnalyticsManager" /* 13138 */;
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
