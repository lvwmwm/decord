// Module ID: 19609
// Function ID: 19610
// Name: smartSearchViewabilityConfig
// Dependencies: [13044, 8998, 13070, 13065, 2]

// Module 19609 (smartSearchViewabilityConfig)
import SearchConstants from "SearchConstants" /* 8998 */;
import SmartSearchConstants from "SmartSearchConstants" /* 13044 */;
import SearchSessionAnalyticsManagerDefault from "SearchSessionAnalyticsManager" /* 13065 */;
import SmartSearchAnalyticsManagerDefault from "SmartSearchAnalyticsManager" /* 13070 */;
import size from "module_2" /* 2 */;

const SMART_SEARCH_VIEWABILITY_THRESHOLD_PERCENT = SmartSearchConstants.SMART_SEARCH_VIEWABILITY_THRESHOLD_PERCENT;
const SearchListItemTypes = SearchConstants.SearchListItemTypes;
let obj = {
  viewabilityConfig: { viewAreaCoveragePercentThreshold: SMART_SEARCH_VIEWABILITY_THRESHOLD_PERCENT, waitForInteraction: false },
  onViewableItemsChanged(viewableItems) {
    viewableItems = viewableItems.viewableItems;
    const someResult = viewableItems.some((item) => item.item.type === constants.SMART_SEARCH);
    const obj = SmartSearchAnalyticsManagerDefault;
    obj.setIsRowViewable(someResult, SearchSessionAnalyticsManagerDefault);
  }
};
const items = [obj];
const result = size.fileFinishedImporting("modules/intelligence_layer/search/native/smartSearchViewabilityConfig.tsx");

export const smartSearchViewabilityConfig = items;
