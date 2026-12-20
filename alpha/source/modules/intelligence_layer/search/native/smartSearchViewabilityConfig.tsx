// Module ID: 19904
// Function ID: 19905
// Name: smartSearchViewabilityConfig
// Dependencies: [12228, 9188, 12256, 12249, 2]

// Module 19904 (smartSearchViewabilityConfig)
import SearchConstants from "SearchConstants" /* 9188 */;
import SmartSearchConstants from "SmartSearchConstants" /* 12228 */;
import SearchSessionAnalyticsManagerDefault from "SearchSessionAnalyticsManager" /* 12249 */;
import SmartSearchAnalyticsManagerDefault from "SmartSearchAnalyticsManager" /* 12256 */;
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
