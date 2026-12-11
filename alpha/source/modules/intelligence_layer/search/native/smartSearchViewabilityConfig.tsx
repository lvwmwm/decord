// Module ID: 19636
// Function ID: 19637
// Name: smartSearchViewabilityConfig
// Dependencies: [13309, 9106, 13335, 13330, 2]

// Module 19636 (smartSearchViewabilityConfig)
import SearchConstants from "SearchConstants" /* 9106 */;
import SmartSearchConstants from "SmartSearchConstants" /* 13309 */;
import SearchSessionAnalyticsManagerDefault from "SearchSessionAnalyticsManager" /* 13330 */;
import SmartSearchAnalyticsManagerDefault from "SmartSearchAnalyticsManager" /* 13335 */;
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
