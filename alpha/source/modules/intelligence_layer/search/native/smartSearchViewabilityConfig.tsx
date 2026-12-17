// Module ID: 19860
// Function ID: 19861
// Name: smartSearchViewabilityConfig
// Dependencies: [12043, 9200, 12071, 12064, 2]

// Module 19860 (smartSearchViewabilityConfig)
import SearchConstants from "SearchConstants" /* 9200 */;
import SmartSearchConstants from "SmartSearchConstants" /* 12043 */;
import SearchSessionAnalyticsManagerDefault from "SearchSessionAnalyticsManager" /* 12064 */;
import SmartSearchAnalyticsManagerDefault from "SmartSearchAnalyticsManager" /* 12071 */;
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
