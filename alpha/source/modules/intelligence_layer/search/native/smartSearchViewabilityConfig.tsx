// Module ID: 20105
// Function ID: 20106
// Name: smartSearchViewabilityConfig
// Dependencies: [12489, 9305, 12517, 12510, 2]

// Module 20105 (smartSearchViewabilityConfig)
import SearchConstants from "SearchConstants" /* 9305 */;
import SmartSearchConstants from "SmartSearchConstants" /* 12489 */;
import SearchSessionAnalyticsManagerDefault from "SearchSessionAnalyticsManager" /* 12510 */;
import SmartSearchAnalyticsManagerDefault from "SmartSearchAnalyticsManager" /* 12517 */;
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
