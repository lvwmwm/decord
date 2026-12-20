// Module ID: 18417
// Function ID: 18418
// Name: usePageState
// Dependencies: [560, 2]

// Module 18417 (usePageState)
import module_560 from "module_560" /* 560 */;
import size from "module_2" /* 2 */;

let closure_0 = { skus: [], currentPage: 0, totalCount: 0, hasMorePages: false, searchError: null, searchErrorReason: null, isFetchingResults: false, resultsSearchQuery: null, resultsRequestId: null };
let obj = module_560.create((arg0, arg1) => {
  closure_0 = arg0;
  let closure_1 = arg1;
  let obj = {
    latestRequestId: 0,
    startRequest() {
      const sum = closure_1().latestRequestId + 1;
      closure_0({ latestRequestId: sum, isFetchingResults: true });
      return sum;
    },
    onSetResponse(pageOffset, resultsSearchQuery, resultsRequestId) {
      let sum;
      const obj = { currentPage: sum, resultsSearchQuery, resultsRequestId, searchErrorReason: null };
      sum = Math.floor(pageOffset.pageOffset / pageOffset.pageLimit) + 1;
      const merged = Object.assign(pageOffset);
      closure_0(obj);
    },
    setSearchError(searchError, resultsSearchQuery, searchErrorReason, resultsRequestId) {
      const obj = { searchError, searchErrorReason, resultsSearchQuery, resultsRequestId };
      const merged = Object.assign(closure_0);
      closure_0(obj);
    },
    setIsFetchingResults(isFetchingResults) {
      const obj = { isFetchingResults };
      closure_0(obj);
    },
    clearError() {
      closure_0({ searchError: null });
    },
    clear() {
      const obj = {};
      const merged = Object.assign(closure_0);
      closure_0(obj);
    }
  };
  let merged = Object.assign(closure_0);
  return obj;
});
const result = size.fileFinishedImporting("modules/collectibles/states/usePageState.tsx");

export const usePageState = obj;
