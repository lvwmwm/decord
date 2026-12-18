// Module ID: 19945
// Function ID: 19946
// Name: smartSearchViewabilityConfig
// Dependencies: [12073, 9216, 12101, 12094, 2]

// Module 19945 (smartSearchViewabilityConfig)
import SearchConstants from "SearchConstants" /* 9216 */;
import SmartSearchConstants from "SmartSearchConstants" /* 12073 */;
import SearchSessionAnalyticsManagerDefault from "SearchSessionAnalyticsManager" /* 12094 */;
import SmartSearchAnalyticsManagerDefault from "SmartSearchAnalyticsManager" /* 12101 */;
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
