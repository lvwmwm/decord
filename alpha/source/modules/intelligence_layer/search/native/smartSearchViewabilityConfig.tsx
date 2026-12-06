// Module ID: 19448
// Function ID: 19449
// Name: smartSearchViewabilityConfig
// Dependencies: [13171, 9034, 13197, 13192, 2]

// Module 19448 (smartSearchViewabilityConfig)
import SearchConstants from "SearchConstants" /* 9034 */;
import SmartSearchConstants from "SmartSearchConstants" /* 13171 */;
import SearchSessionAnalyticsManagerDefault from "SearchSessionAnalyticsManager" /* 13192 */;
import SmartSearchAnalyticsManagerDefault from "SmartSearchAnalyticsManager" /* 13197 */;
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
