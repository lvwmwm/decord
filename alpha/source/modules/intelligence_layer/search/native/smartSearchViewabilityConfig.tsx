// Module ID: 19558
// Function ID: 19559
// Name: smartSearchViewabilityConfig
// Dependencies: [13249, 9059, 13275, 13270, 2]

// Module 19558 (smartSearchViewabilityConfig)
import SearchConstants from "SearchConstants" /* 9059 */;
import SmartSearchConstants from "SmartSearchConstants" /* 13249 */;
import SearchSessionAnalyticsManagerDefault from "SearchSessionAnalyticsManager" /* 13270 */;
import SmartSearchAnalyticsManagerDefault from "SmartSearchAnalyticsManager" /* 13275 */;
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
