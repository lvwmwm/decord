// Module ID: 20123
// Function ID: 20124
// Name: smartSearchViewabilityConfig
// Dependencies: [12616, 9307, 12644, 12637, 2]

// Module 20123 (smartSearchViewabilityConfig)
import SearchConstants from "SearchConstants" /* 9307 */;
import SmartSearchConstants from "SmartSearchConstants" /* 12616 */;
import SearchSessionAnalyticsManagerDefault from "SearchSessionAnalyticsManager" /* 12637 */;
import SmartSearchAnalyticsManagerDefault from "SmartSearchAnalyticsManager" /* 12644 */;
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
