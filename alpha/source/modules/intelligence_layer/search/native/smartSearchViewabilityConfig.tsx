// Module ID: 20049
// Function ID: 20050
// Name: smartSearchViewabilityConfig
// Dependencies: [12393, 9307, 12421, 12414, 2]

// Module 20049 (smartSearchViewabilityConfig)
import SearchConstants from "SearchConstants" /* 9307 */;
import SmartSearchConstants from "SmartSearchConstants" /* 12393 */;
import SearchSessionAnalyticsManagerDefault from "SearchSessionAnalyticsManager" /* 12414 */;
import SmartSearchAnalyticsManagerDefault from "SmartSearchAnalyticsManager" /* 12421 */;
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
