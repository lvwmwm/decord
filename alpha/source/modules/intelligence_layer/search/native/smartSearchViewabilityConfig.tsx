// Module ID: 20032
// Function ID: 20033
// Name: smartSearchViewabilityConfig
// Dependencies: [12385, 9302, 12413, 12406, 2]

// Module 20032 (smartSearchViewabilityConfig)
import SearchConstants from "SearchConstants" /* 9302 */;
import SmartSearchConstants from "SmartSearchConstants" /* 12385 */;
import SearchSessionAnalyticsManagerDefault from "SearchSessionAnalyticsManager" /* 12406 */;
import SmartSearchAnalyticsManagerDefault from "SmartSearchAnalyticsManager" /* 12413 */;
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
