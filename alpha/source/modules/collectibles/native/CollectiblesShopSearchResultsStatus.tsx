// Module ID: 18550
// Function ID: 18551
// Name: CollectiblesShopSearchResultsStatus
// Dependencies: [2]
// Exports: getCollectiblesShopSearchResultsStatus

// Module 18550 (CollectiblesShopSearchResultsStatus)
import size from "module_2" /* 2 */;

const CollectiblesShopSearchResultsStatus = { LOADING: "loading", RESULTS: "results", NO_RESULTS: "no_results", ERROR: "error" };
const result = size.fileFinishedImporting("modules/collectibles/native/CollectiblesShopSearchResultsStatus.tsx");

export { CollectiblesShopSearchResultsStatus };
export function getCollectiblesShopSearchResultsStatus(hasResponse) {
  if (hasResponse.hasResponse) {
    let LOADING;
    if (!hasResponse.isFetchingResults) {
      if (hasResponse.hasError) {
        LOADING = obj.ERROR;
      } else if (tmp) {
        LOADING = obj.LOADING;
      } else if (tmp2 > 0) {
        LOADING = obj.RESULTS;
      } else {
        LOADING = obj.NO_RESULTS;
      }
    }
    return LOADING;
  }
  LOADING = obj.LOADING;
}
