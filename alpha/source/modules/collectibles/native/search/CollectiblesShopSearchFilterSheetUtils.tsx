// Module ID: 18423
// Function ID: 18424
// Name: CollectiblesShopSearchFilterSheetUtils
// Dependencies: [1071, 1259, 2]
// Exports: getFilterToggleCtaName, getHasActiveSearchFilters, trackCollectiblesShopSearchFilterAction

// Module 18423 (CollectiblesShopSearchFilterSheetUtils)
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import size from "module_2" /* 2 */;

const AnalyticEvents = Constants.AnalyticEvents;
const result = size.fileFinishedImporting("modules/collectibles/native/search/CollectiblesShopSearchFilterSheetUtils.tsx");

export const COLLECTIBLES_SHOP_SEARCH_FILTER_SHEET_KEY = "collectibles-shop-search-filter-sheet";
export const CollectiblesShopSearchFilterCtaName = { OPEN: "filter sheet open", DONE: "filter sheet done", RESET: "filter reset" };
export function getFilterToggleCtaName(arg0, checked) {
  let str = "on";
  const tmp = checked;
  if (tmp) {
    str = "off";
  }
  return "filter " + arg0 + " " + str;
}
export function trackCollectiblesShopSearchFilterAction(DONE, analyticsContext) {
  let pageCategory;
  let pageIndex;
  let pageSection;
  let pageSize;
  let sessionId;
  const track = AnalyticsUtilsDefault.track;
  const COLLECTIBLES_SHOP_ELEMENT_CLICKED = AnalyticEvents.COLLECTIBLES_SHOP_ELEMENT_CLICKED;
  AnalyticsUtilsDefault;
  if (analyticsContext != null) {
    sessionId = analyticsContext.sessionId;
  }
  const obj = { collectibles_shop_session_id: sessionId, page_section: pageSection, page_category: pageCategory, page_index: pageIndex, page_size: pageSize, cta_name: DONE, page_type: "search" };
  pageSection = undefined;
  if (analyticsContext != null) {
    pageSection = analyticsContext.pageSection;
  }
  pageCategory = undefined;
  if (analyticsContext != null) {
    pageCategory = analyticsContext.pageCategory;
  }
  pageIndex = undefined;
  if (analyticsContext != null) {
    pageIndex = analyticsContext.pageIndex;
  }
  pageSize = undefined;
  if (analyticsContext != null) {
    pageSize = analyticsContext.pageSize;
  }
  track(COLLECTIBLES_SHOP_ELEMENT_CLICKED, obj);
}
export function getHasActiveSearchFilters(itemTypeFilters) {
  return itemTypeFilters.itemTypeFilters.size > 0;
}
