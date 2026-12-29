// Module ID: 20080
// Function ID: 20081
// Name: smartSearchViewabilityConfig
// Dependencies: [12471, 9308, 12499, 12492, 2]

// Module 20080 (smartSearchViewabilityConfig)
import SearchConstants from "SearchConstants" /* 9308 */;
import SmartSearchConstants from "SmartSearchConstants" /* 12471 */;
import SearchSessionAnalyticsManagerDefault from "SearchSessionAnalyticsManager" /* 12492 */;
import SmartSearchAnalyticsManagerDefault from "SmartSearchAnalyticsManager" /* 12499 */;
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
