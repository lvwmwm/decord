// Module ID: 20117
// Function ID: 20118
// Name: smartSearchViewabilityConfig
// Dependencies: [12605, 9305, 12633, 12626, 2]

// Module 20117 (smartSearchViewabilityConfig)
import SearchConstants from "SearchConstants" /* 9305 */;
import SmartSearchConstants from "SmartSearchConstants" /* 12605 */;
import SearchSessionAnalyticsManagerDefault from "SearchSessionAnalyticsManager" /* 12626 */;
import SmartSearchAnalyticsManagerDefault from "SmartSearchAnalyticsManager" /* 12633 */;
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
