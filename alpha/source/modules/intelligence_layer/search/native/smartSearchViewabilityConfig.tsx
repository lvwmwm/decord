// Module ID: 20034
// Function ID: 20035
// Name: smartSearchViewabilityConfig
// Dependencies: [12387, 9304, 12415, 12408, 2]

// Module 20034 (smartSearchViewabilityConfig)
import SearchConstants from "SearchConstants" /* 9304 */;
import SmartSearchConstants from "SmartSearchConstants" /* 12387 */;
import SearchSessionAnalyticsManagerDefault from "SearchSessionAnalyticsManager" /* 12408 */;
import SmartSearchAnalyticsManagerDefault from "SmartSearchAnalyticsManager" /* 12415 */;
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
