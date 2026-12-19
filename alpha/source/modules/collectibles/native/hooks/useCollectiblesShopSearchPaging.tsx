// Module ID: 18422
// Function ID: 18423
// Name: useCollectiblesShopSearchPaging
// Dependencies: [5, 32, 19, 18413, 18418, 18414, 18423, 17478, 2]
// Exports: useCollectiblesShopSearchPaging

// Module 18422 (useCollectiblesShopSearchPaging)
import appendSearchPageSkus from "appendSearchPageSkus" /* 18423 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let c5, c6;

let _asyncToGenerator = _asyncToGenerator_mod;
let _slicedToArray = _slicedToArray_mod;
let result = size.fileFinishedImporting("modules/collectibles/native/hooks/useCollectiblesShopSearchPaging.tsx");

export const MAX_HIDDEN_PAGE_LOADS = 1;
export function useCollectiblesShopSearchPaging(firstPageSkus) {
  let c2;
  let ref;
  let tmp5;
  firstPageSkus = firstPageSkus.firstPageSkus;
  const itemType = firstPageSkus.itemType;
  _asyncToGenerator = undefined;
  _slicedToArray = undefined;
  let obj4;
  let callback;
  let closure_6;
  const firstPageHasMore = firstPageSkus.firstPageHasMore;
  let obj = firstPageSkus(itemType[5]);
  const pageState = obj.usePageState((resultsRequestId) => resultsRequestId.resultsRequestId);
  let obj2 = firstPageSkus(itemType[5]);
  let str = pageState;
  const pageState1 = obj2.usePageState((isFetchingResults) => isFetchingResults.isFetchingResults);
  if (pageState == null) {
    str = "";
  }
  let str2 = itemType;
  if (itemType == null) {
    str2 = "";
  }
  const combined = "" + str + ":" + str2;
  let obj3 = obj4;
  let tmp4 = _slicedToArray(obj4.useState(null), 2);
  [tmp5, c2] = tmp4;
  _slicedToArray = obj4.useRef(null);
  let queryKey;
  if (tmp5 != null) {
    queryKey = tmp5.queryKey;
  }
  if (queryKey !== combined) {
    obj4 = { queryKey: combined, pageSkus: [], nextOffset: firstPageSkus.length, hasMorePages: firstPageHasMore, isLoadingMore: false, hasLoadMoreError: false, hiddenPageLoadCount: 0 };
  }
  obj4 = tmp5;
  let items = [firstPageSkus, tmp5.pageSkus];
  const memo = obj3.useMemo(() => {
    const obj = appendSearchPageSkus;
    return obj.appendSearchPageSkus(firstPageSkus, obj4.pageSkus);
  }, items);
  const useCallback = obj3.useCallback;
  let closure_0 = _asyncToGenerator(async (arg0, value) => {
    let closure_2;
    let current;
    let obj6;
    let tmp;
    function getPageRequestBody(current, nextOffset) {
      let item_types;
      let tmp;
      let tmp2;
      const fromFilterStateToRequestBody = closure_1_0(current[3]).fromFilterStateToRequestBody;
      closure_1_0(current[3]);
      const useFilterState = closure_1_0(current[3]).useFilterState;
      const result = fromFilterStateToRequestBody(useFilterState.getState(), false);
      const obj = { item_types, offset: nextOffset, limit: tmp(tmp2[4]).COLLECTIBLES_SHOP_SEARCH_PAGE_SIZE };
      const merged = Object.assign(result);
      tmp = closure_1_0;
      tmp2 = current;
      if (null != current) {
        const items = [current];
        item_types = items;
      } else {
        item_types = result.item_types;
      }
      return obj;
    }
    closure_0 = arg0;
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else {
      const flag = true;
      const flag2 = false;
      if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          let obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: "+95" };
        }
      } else {
        let c4;
        try {
          c6 = 2;
          const tmp4 = c5;
          if (0 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              let closure_1;
              ref.current = closure_0.queryKey;
              obj4 = { isLoadingMore: true, hasLoadMoreError: false };
              let merged = Object.assign(closure_0);
              tmp(obj4);
              c4 = 2;
              c5 = 3;
              c6 = 1;
              const obj5 = { value: obj6.search(getPageRequestBody(current, closure_0.nextOffset)), done: false };
              obj6 = closure_0(itemType[7]);
              return obj5;
            }
          } else if (1 === tmp4) {
            c4 = 0;
            current = closure_0.queryKey;
            const tmp25 = ref;
            if (ref.current === current) {
              current = ref;
              ref.current = null;
            }
            throw tmp25;
          } else {
            if (2 === tmp4) {
              c4 = 1;
              current = tmp;
              tmp((queryKey) => {
                let tmp = queryKey;
                if (null != queryKey) {
                  tmp = queryKey;
                  if (queryKey.queryKey === closure_1_0.queryKey) {
                    const obj = { isLoadingMore: false, hasLoadMoreError: true };
                    const merged = Object.assign(queryKey);
                    tmp = obj;
                  }
                }
                return tmp;
              });
            } else if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 0;
              if (ref.current === closure_0.queryKey) {
                ref.current = null;
              }
              c6 = 3;
              let obj = { value, done: true };
              return obj;
            } else {
              closure_1 = value;
              current = tmp;
              const tmp7 = tmp((queryKey) => {
                let obj2;
                let tmp = queryKey;
                if (null != queryKey) {
                  tmp = queryKey;
                  if (queryKey.queryKey === closure_1_0.queryKey) {
                    const obj = { pageSkus: obj2.appendSearchPageSkus(queryKey.pageSkus, closure_1_1.skus), nextOffset: closure_1_1.pagination.offset + closure_1_1.skus.length, hasMorePages: closure_1_1.pagination.has_more, isLoadingMore: false };
                    const merged = Object.assign(queryKey);
                    tmp = obj;
                    obj2 = closure_0(current[6]);
                  }
                }
                return tmp;
              });
              c4 = 1;
            }
            c4 = 0;
            current = ref.current;
            if (current === closure_0.queryKey) {
              ref.current = null;
            }
            c6 = 3;
            return { value: "JSON", done: "+95" };
          }
        } catch (tmp30) {
          if (0 === c4) {
            c6 = 3;
            throw tmp30;
          } else if (1 === tmp32) {
            c5 = 1;
          } else {
            c5 = 2;
          }
        }
      }
    }
  });
  const items1 = [itemType];
  callback = useCallback(function() {
    return closure_0(...arguments);
  }, items1);
  let tmp9 = null != pageState && !pageState1 && tmp5.hasMorePages && !tmp5.isLoadingMore;
  closure_6 = tmp9;
  const items2 = [tmp9, tmp5, callback];
  const items3 = [tmp9, tmp5, callback];
  const callback1 = obj3.useCallback(() => {
    const tmp = closure_6 && !obj4.hasLoadMoreError && ref.current !== obj4.queryKey;
    if (tmp) {
      const obj = { hiddenPageLoadCount: 0 };
      const merged = Object.assign(obj4);
      callback(obj);
    }
  }, items2);
  const items4 = [tmp9, tmp5, callback];
  const callback2 = obj3.useCallback(() => {
    let hasLoadMoreError = !closure_6;
    if (closure_6) {
      hasLoadMoreError = obj4.hasLoadMoreError;
    }
    if (!hasLoadMoreError) {
      hasLoadMoreError = obj4.hiddenPageLoadCount >= 1;
    }
    if (!hasLoadMoreError) {
      hasLoadMoreError = ref.current === obj4.queryKey;
    }
    if (!hasLoadMoreError) {
      const obj = { hiddenPageLoadCount: obj4.hiddenPageLoadCount + 1 };
      const merged = Object.assign(obj4);
      callback(obj);
    }
  }, items3);
  let obj5 = {
    skus: memo,
    hasMorePages: tmp5.hasMorePages,
    isLoadingMore: tmp5.isLoadingMore,
    hasLoadMoreError: tmp5.hasLoadMoreError,
    hasReachedHiddenPageLimit: tmp5.hiddenPageLoadCount >= 1,
    loadMore: callback1,
    loadHiddenPage: callback2,
    retryLoadMore: obj3.useCallback(() => {
      const tmp = closure_6 && ref.current !== obj4.queryKey;
      if (tmp) {
        const obj = { hiddenPageLoadCount: 1 };
        const merged = Object.assign(obj4);
        callback(obj);
      }
    }, items4)
  };
  return obj5;
}
