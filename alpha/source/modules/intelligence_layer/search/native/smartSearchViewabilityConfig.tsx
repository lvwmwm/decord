// Module ID: 19910
// Function ID: 19911
// Name: smartSearchViewabilityConfig
// Dependencies: [12271, 9188, 12299, 12292, 2]

// Module 19910 (smartSearchViewabilityConfig)
import SearchConstants from "SearchConstants" /* 9188 */;
import SmartSearchConstants from "SmartSearchConstants" /* 12271 */;
import SearchSessionAnalyticsManagerDefault from "SearchSessionAnalyticsManager" /* 12292 */;
import SmartSearchAnalyticsManagerDefault from "SmartSearchAnalyticsManager" /* 12299 */;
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
