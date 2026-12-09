// Module ID: 19126
// Function ID: 19127
// Name: smartSearchViewabilityConfig
// Dependencies: [13356, 9077, 13384, 13382, 2]

// Module 19126 (smartSearchViewabilityConfig)
import SearchConstants from "SearchConstants" /* 9077 */;
import SmartSearchConstants from "SmartSearchConstants" /* 13356 */;
import SearchSessionAnalyticsManagerDefault from "SearchSessionAnalyticsManager" /* 13382 */;
import SmartSearchAnalyticsManagerDefault from "SmartSearchAnalyticsManager" /* 13384 */;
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
