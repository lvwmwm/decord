// Module ID: 18359
// Function ID: 18360
// Name: openCollectiblesShopSearchFilterSheet
// Dependencies: [18358, 5764, 18360, 2127, 2]
// Exports: openCollectiblesShopSearchFilterSheet

// Module 18359 (openCollectiblesShopSearchFilterSheet)
import asyncRequire from "asyncRequire" /* 2127 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5764 */;
import CollectiblesShopSearchFilterSheetUtils from "CollectiblesShopSearchFilterSheetUtils" /* 18358 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/collectibles/native/search/openCollectiblesShopSearchFilterSheet.tsx");

export function openCollectiblesShopSearchFilterSheet(arg0) {
  let obj = arg0;
  if (arg0 === undefined) {
    obj = {};
  }
  const analyticsContext = obj.analyticsContext;
  const onClose = obj.onClose;
  const obj2 = CollectiblesShopSearchFilterSheetUtils;
  const result = obj2.trackCollectiblesShopSearchFilterAction(CollectiblesShopSearchFilterSheetUtils.CollectiblesShopSearchFilterCtaName.OPEN, analyticsContext);
  const openLazy = ActionSheetActionCreatorsDefault.openLazy;
  ActionSheetActionCreatorsDefault;
  const tmp3 = asyncRequire(18360, dependencyMap.paths);
  openLazy(tmp3, CollectiblesShopSearchFilterSheetUtils.COLLECTIBLES_SHOP_SEARCH_FILTER_SHEET_KEY, { analyticsContext, onClose });
}
