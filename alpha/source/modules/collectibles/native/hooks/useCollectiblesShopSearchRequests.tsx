// Module ID: 18543
// Function ID: 18544
// Name: useCollectiblesShopSearchRequests
// Dependencies: [19, 18538, 18539, 18544, 2]
// Exports: useCollectiblesShopSearchRequests

// Module 18543 (useCollectiblesShopSearchRequests)
import useFilterState2 from "useFilterState" /* 18538 */;
import usePageState2 from "usePageState" /* 18539 */;
import useTrackCollectiblesSearchQuery from "useTrackCollectiblesSearchQuery" /* 18544 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let resultsRequestId;

function resetSearchState() {
  const useFilterState = useFilterState2.useFilterState;
  const state = useFilterState.getState();
  const setQueryPageSize = state.setQueryPageSize;
  state.reset();
  setQueryPageSize(0);
  const usePageState = usePageState2.usePageState;
  const state1 = usePageState.getState();
  state1.clear();
}
const result = size.fileFinishedImporting("modules/collectibles/native/hooks/useCollectiblesShopSearchRequests.tsx");

export const COLLECTIBLES_SHOP_SEARCH_PAGE_SIZE = 30;
export function useCollectiblesShopSearchRequests() {
  const effect = react.useEffect(() => {
    const useFilterState = useFilterState2.useFilterState;
    const state = useFilterState.getState();
    state.setQueryPageSize(30);
  }, []);
  let obj = useFilterState2;
  const filterStateSubscription = obj.useFilterStateSubscription(false);
  const effect1 = react.useEffect(() => {
    let c0 = null;
    let usePageState = c0(closure_1[2]).usePageState;
    return usePageState.subscribe((resultsRequestId) => {
      if (null != resultsRequestId.resultsRequestId) {
        if (resultsRequestId.resultsRequestId !== resultsRequestId.latestRequestId) {
          resultsRequestId = undefined;
          if (resultsRequestId != null) {
            resultsRequestId = resultsRequestId.resultsRequestId;
          }
          if (resultsRequestId === resultsRequestId.latestRequestId) {
            const usePageState = usePageState2.usePageState;
            const setState = usePageState.setState;
            const obj = { isFetchingResults: false };
            const merged = Object.assign(resultsRequestId);
            setState(obj);
          }
        }
      }
    });
  }, []);
  const obj2 = useTrackCollectiblesSearchQuery;
  const clearPendingSearchQueryOnUnmount = obj2.useClearPendingSearchQueryOnUnmount();
  const effect2 = react.useEffect(() => resetSearchState, []);
}
