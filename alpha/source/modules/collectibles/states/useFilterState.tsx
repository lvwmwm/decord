// Module ID: 18206
// Function ID: 18207
// Name: useFilterState
// Dependencies: [5, 19, 1073, 1076, 1077, 560, 5901, 1341, 18207, 17265, 2]
// Exports: useFilterStateSubscription

// Module 18206 (useFilterState)
import CollectibleSearchSortType from "CollectibleSearchSortType" /* 1076 */;
import CollectibleSearchSortDirection from "CollectibleSearchSortDirection" /* 1077 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import CollectiblesShopConstants from "CollectiblesShopConstants" /* 1073 */;
import module_560 from "module_560" /* 560 */;
import combine from "combine" /* 5901 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c6, c7, state;

let closure_4;
let hasOwnProperty;
let set;
let set1;
let set2;
function fromFilterStateToRequestBody(itemTypeFilters, arg1) {
  let colorFilters;
  let offerEligible;
  let orbEligible;
  let queryPageOffset;
  let queryPageSize;
  let searchQuery;
  let substr;
  let themeFilters;
  let thirdPartyOnly;
  ({ thirdPartyOnly, sort, searchQuery } = itemTypeFilters);
  const obj = { item_types: Array.from(itemTypeFilters.itemTypeFilters), colors: Array.from(colorFilters), themes: Array.from(themeFilters), orbs_eligible: orbEligible || undefined, is_first_party: !thirdPartyOnly && undefined, promotion_filter: offerEligible || undefined, offset: queryPageOffset, limit: queryPageSize, sort_type: sort.sortType, sort_direction: sort.sortDirection, search: substr, include_unpublished: arg1 || undefined, published_collections_only: true };
  ({ colorFilters, themeFilters, orbEligible, offerEligible, queryPageSize, queryPageOffset } = itemTypeFilters);
  substr = undefined;
  if ("" !== searchQuery) {
    substr = searchQuery.slice(0, hasOwnProperty);
  }
  return obj;
}
({ CollectiblesSearchErrorType: closure_4, SHOP_SEARCH_QUERY_MAX_LENGTH: hasOwnProperty } = CollectiblesShopConstants);
const sort = { sortType: CollectibleSearchSortType.CollectibleSearchSortType.RECENCY, sortDirection: CollectibleSearchSortDirection.CollectibleSearchSortDirection.DESC };
let obj2 = { sortType: CollectibleSearchSortType.CollectibleSearchSortType.POPULARITY, sortDirection: CollectibleSearchSortDirection.CollectibleSearchSortDirection.DESC };
let obj3 = { sortType: CollectibleSearchSortType.CollectibleSearchSortType.RELEVANCE, sortDirection: CollectibleSearchSortDirection.CollectibleSearchSortDirection.DESC };
let obj4 = { itemTypeFilters: set, colorFilters: set1, themeFilters: set2, orbEligible: false, thirdPartyOnly: false, offerEligible: false, sort, searchQuery: "", queryPageSize: 0, queryPageOffset: 0, isFetchingResults: false, userHasSelectedSort: false, currentTab: null };
set = new Set();
set1 = new Set();
set2 = new Set();
const create = module_560.create;
let obj5 = create(combine.subscribeWithSelector((arg0, arg1) => {
  let closure_0 = arg0;
  let closure_1 = arg1;
  let obj = {
    hasDefaultFilters() {
      const obj = closure_1();
      let tmp3 = !obj.hasFilters();
      obj.hasFilters();
      if (tmp3) {
        tmp3 = tmp().sort.sortType === obj.sortType;
      }
      if (tmp3) {
        tmp3 = tmp().sort.sortDirection === obj.sortDirection;
      }
      return tmp3;
    },
    hasFilters() {
      let offerEligible;
      let orbEligible;
      let searchQuery;
      let thirdPartyOnly;
      const items = [, , ];
      ({ itemTypeFilters: arr[0], colorFilters: arr[1], themeFilters: arr[2], orbEligible, thirdPartyOnly, offerEligible, searchQuery } = closure_1());
      closure_1();
      const tmp2 = items.some((size) => size.size > 0) || orbEligible || thirdPartyOnly || offerEligible || "" !== searchQuery;
      return tmp2;
    },
    hasRelevanceFilters() {
      const tmp = closure_1();
      let tmp2 = tmp.colorFilters.size > 0 || tmp.themeFilters.size > 0;
      const str = tmp.searchQuery;
      if (!tmp2) {
        tmp2 = "" !== str.trim();
      }
      return tmp2;
    },
    onToggleItemType(arg0) {
      closure_0 = arg0;
      closure_0((itemTypeFilters) => {
        set = new Set(itemTypeFilters.itemTypeFilters);
        if (set.has(closure_0)) {
          set.delete(closure_0);
        } else {
          set.add(closure_0);
        }
        const obj = { itemTypeFilters: set, queryPageOffset: 0 };
        const merged = Object.assign(itemTypeFilters);
        if (!itemTypeFilters.userHasSelectedSort) {
          const str = obj.searchQuery;
          if (obj.colorFilters.size <= 0) {
            if (obj.themeFilters.size <= 0) {
              let tmp6;
              if ("" === str.trim()) {
                tmp6 = tmp5.size > 0 ? closure_2_7 : closure_2_6;
              }
              obj.sort = tmp6;
            }
          }
          tmp6 = closure_2_8;
        }
        return obj;
      });
    },
    onToggleColor(arg0) {
      closure_0 = arg0;
      closure_0((colorFilters) => {
        set = new Set(colorFilters.colorFilters);
        if (set.has(closure_0)) {
          set.delete(closure_0);
        } else {
          set.add(closure_0);
        }
        const obj = { colorFilters: set, queryPageOffset: 0 };
        const merged = Object.assign(colorFilters);
        if (!colorFilters.userHasSelectedSort) {
          const str = obj.searchQuery;
          if (obj.colorFilters.size <= 0) {
            if (obj.themeFilters.size <= 0) {
              let tmp6;
              if ("" === str.trim()) {
                tmp6 = tmp5.size > 0 ? closure_2_7 : closure_2_6;
              }
              obj.sort = tmp6;
            }
          }
          tmp6 = closure_2_8;
        }
        return obj;
      });
    },
    onToggleTheme(arg0) {
      closure_0 = arg0;
      closure_0((themeFilters) => {
        set = new Set(themeFilters.themeFilters);
        if (set.has(closure_0)) {
          set.delete(closure_0);
        } else {
          set.add(closure_0);
        }
        const obj = { themeFilters: set, queryPageOffset: 0 };
        const merged = Object.assign(themeFilters);
        if (!themeFilters.userHasSelectedSort) {
          const str = obj.searchQuery;
          if (obj.colorFilters.size <= 0) {
            if (obj.themeFilters.size <= 0) {
              let tmp6;
              if ("" === str.trim()) {
                tmp6 = tmp5.size > 0 ? closure_2_7 : closure_2_6;
              }
              obj.sort = tmp6;
            }
          }
          tmp6 = closure_2_8;
        }
        return obj;
      });
    },
    onToggleOrbEligible() {
      closure_0((orbEligible) => {
        const obj = { orbEligible: !orbEligible.orbEligible, queryPageOffset: 0 };
        const merged = Object.assign(orbEligible);
        if (!orbEligible.userHasSelectedSort) {
          const str = obj.searchQuery;
          if (obj.colorFilters.size <= 0) {
            if (obj.themeFilters.size <= 0) {
              let tmp3;
              if ("" === str.trim()) {
                tmp3 = tmp2.size > 0 ? closure_1_7 : closure_1_6;
              }
              obj.sort = tmp3;
            }
          }
          tmp3 = closure_1_8;
        }
        return obj;
      });
    },
    onToggleThirdPartyOnly() {
      closure_0((thirdPartyOnly) => {
        const obj = { thirdPartyOnly: !thirdPartyOnly.thirdPartyOnly, queryPageOffset: 0 };
        const merged = Object.assign(thirdPartyOnly);
        if (!thirdPartyOnly.userHasSelectedSort) {
          const str = obj.searchQuery;
          if (obj.colorFilters.size <= 0) {
            if (obj.themeFilters.size <= 0) {
              let tmp3;
              if ("" === str.trim()) {
                tmp3 = tmp2.size > 0 ? closure_1_7 : closure_1_6;
              }
              obj.sort = tmp3;
            }
          }
          tmp3 = closure_1_8;
        }
        return obj;
      });
    },
    onToggleOfferEligible() {
      closure_0((offerEligible) => {
        const obj = { offerEligible: !offerEligible.offerEligible, queryPageOffset: 0 };
        const merged = Object.assign(offerEligible);
        if (!offerEligible.userHasSelectedSort) {
          const str = obj.searchQuery;
          if (obj.colorFilters.size <= 0) {
            if (obj.themeFilters.size <= 0) {
              let tmp3;
              if ("" === str.trim()) {
                tmp3 = tmp2.size > 0 ? closure_1_7 : closure_1_6;
              }
              obj.sort = tmp3;
            }
          }
          tmp3 = closure_1_8;
        }
        return obj;
      });
    },
    onSetSort(sort) {
      const obj = { sort, queryPageOffset: 0, userHasSelectedSort: true };
      closure_0(obj);
    },
    onSetResponse(arg0) {
      closure_0 = arg0;
      closure_0((arg0) => {
        const obj = {};
        const merged = Object.assign(arg0);
        const merged1 = Object.assign(closure_0);
        return obj;
      });
    },
    onSetSearchQuery(arg0) {
      closure_0 = arg0;
      closure_0((userHasSelectedSort) => {
        const obj = { searchQuery, queryPageOffset: 0 };
        const merged = Object.assign(userHasSelectedSort);
        if ("" !== searchQuery.trim()) {
          obj.sort = sort;
          obj.userHasSelectedSort = false;
        } else if (!userHasSelectedSort.userHasSelectedSort) {
          const str = obj.searchQuery;
          if (obj.colorFilters.size <= 0) {
            if (obj.themeFilters.size <= 0) {
              let tmp3;
              if ("" === str.trim()) {
                tmp3 = tmp2.size > 0 ? closure_2_7 : closure_2_6;
              }
              obj.sort = tmp3;
            }
          }
          tmp3 = sort;
        }
        return obj;
      });
    },
    setQueryPageSize(queryPageSize) {
      const obj = { queryPageSize };
      closure_0(obj);
    },
    setQueryPageOffset(queryPageOffset) {
      const obj = { queryPageOffset };
      closure_0(obj);
    },
    setItemTypeFilter(arg0) {
      closure_0 = arg0;
      closure_0((userHasSelectedSort) => {
        const items = [closure_0];
        const obj = { colorFilters: new Set(), themeFilters: new Set(), orbEligible: false, thirdPartyOnly: false, offerEligible: false, itemTypeFilters: set, queryPageOffset: 0 };
        set = new Set(items);
        const merged = Object.assign(userHasSelectedSort);
        new Set();
        new Set();
        if (!userHasSelectedSort.userHasSelectedSort) {
          const str = obj.searchQuery;
          if (obj.colorFilters.size <= 0) {
            if (obj.themeFilters.size <= 0) {
              let tmp6;
              if ("" === str.trim()) {
                tmp6 = tmp5.size > 0 ? closure_2_7 : closure_2_6;
              }
              obj.sort = tmp6;
            }
          }
          tmp6 = closure_2_8;
        }
        return obj;
      });
    },
    setThirdPartyOnlyFilter() {
      closure_0((userHasSelectedSort) => {
        const obj = { colorFilters: new Set(), themeFilters: new Set(), orbEligible: false, thirdPartyOnly: true, offerEligible: false, itemTypeFilters: new Set(), queryPageOffset: 0 };
        const merged = Object.assign(userHasSelectedSort);
        new Set();
        new Set();
        new Set();
        if (!userHasSelectedSort.userHasSelectedSort) {
          const str = obj.searchQuery;
          if (obj.colorFilters.size <= 0) {
            if (obj.themeFilters.size <= 0) {
              let tmp6;
              if ("" === str.trim()) {
                tmp6 = tmp5.size > 0 ? closure_1_7 : closure_1_6;
              }
              obj.sort = tmp6;
            }
          }
          tmp6 = closure_1_8;
        }
        return obj;
      });
    },
    setOfferEligibleFilter() {
      closure_0((userHasSelectedSort) => {
        const obj = { colorFilters: new Set(), themeFilters: new Set(), orbEligible: false, thirdPartyOnly: false, offerEligible: true, itemTypeFilters: new Set(), queryPageOffset: 0 };
        const merged = Object.assign(userHasSelectedSort);
        new Set();
        new Set();
        new Set();
        if (!userHasSelectedSort.userHasSelectedSort) {
          const str = obj.searchQuery;
          if (obj.colorFilters.size <= 0) {
            if (obj.themeFilters.size <= 0) {
              let tmp6;
              if ("" === str.trim()) {
                tmp6 = tmp5.size > 0 ? closure_1_7 : closure_1_6;
              }
              obj.sort = tmp6;
            }
          }
          tmp6 = closure_1_8;
        }
        return obj;
      });
    },
    clearFilters() {
      const obj = { colorFilters: new Set(), themeFilters: new Set(), itemTypeFilters: new Set(), orbEligible: false, thirdPartyOnly: false, offerEligible: false, queryPageOffset: 0 };
      new Set();
      new Set();
      new Set();
      closure_0(obj);
    },
    reset() {
      let queryPageOffset;
      let queryPageSize;
      const obj = { queryPageSize, queryPageOffset };
      ({ queryPageSize, queryPageOffset } = closure_1());
      closure_1();
      const merged = Object.assign(obj4);
      closure_0(obj);
    },
    resetWithSearchQuery(searchQuery) {
      let obj;
      let queryPageSize;
      obj = { queryPageSize, searchQuery, sort: "" !== searchQuery.trim() ? obj3 : obj };
      queryPageSize = closure_1().queryPageSize;
      const merged = Object.assign(obj4);
      closure_0(obj);
    },
    setCurrentTab(currentTab) {
      const obj = { currentTab };
      closure_0(obj);
    }
  };
  let merged = Object.assign(obj4);
  return obj;
}));
const result = size.fileFinishedImporting("modules/collectibles/states/useFilterState.tsx");

export const useFilterState = obj5;
export { fromFilterStateToRequestBody };
export function useFilterStateSubscription(arg0) {
  let startRequest;
  _require = arg0;
  let obj = require("usePageState");
  const pageState = obj.usePageState();
  startRequest = pageState.startRequest;
  const onSetResponse = pageState.onSetResponse;
  const setSearchError = pageState.setSearchError;
  const setIsFetchingResults = pageState.setIsFetchingResults;
  const items = [startRequest, onSetResponse, setSearchError, setIsFetchingResults, arg0];
  const effect = setSearchError.useEffect(() => {
    let obj = state;
    let tmp = fromFilterStateToRequestBody(state.getState(), closure_0);
    closure_0 = tmp;
    function _request() {
      obj = onSetResponse(function*(arg0, value) {
        let Unknownerror;
        let closure_4;
        function fromResponse(skus) {
          return { skus: skus.skus, totalCount: skus.pagination.total, hasMorePages: skus.pagination.has_more, pageOffset: skus.pagination.offset, pageLimit: skus.pagination.limit };
        }
        if (c7 === 2) {
          c7 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp3 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            obj3 = { value, done: true };
            return obj3;
          } else {
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else {
          let c5;
          try {
            let closure_3;
            let closure_1;
            let closure_2;
            let getSearchErrorReason;
            c7 = 2;
            if (0 === c6) {
              if (arg0 === 1) {
                c7 = 3;
                throw value;
              } else if (arg0 === 2) {
                c7 = 3;
                obj4 = { value, done: true };
                return obj4;
              } else {
                closure_3 = tmp;
                closure_1 = undefined;
                closure_2 = undefined;
                closure_0 = Unknownerror();
                const search = limit.search;
                let c0 = search;
                const tmp45 = limit;
                if (search == null) {
                  c0 = "";
                }
                closure_1 = c0;
                c5 = 2;
                obj2 = limit(closure_2_1[9]);
                getSearchErrorReason = obj2.search(tmp45);
                c6 = 3;
                c7 = 1;
                obj5 = { value: getSearchErrorReason, done: false };
                return obj5;
              }
            } else if (1 === c6) {
              c5 = 0;
              getSearchErrorReason = tmp37(false);
              throw tmp37;
            } else {
              if (2 === c6) {
                c5 = 1;
                closure_3 = tmp37;
                getSearchErrorReason = closure_3;
                let message;
                const tmp18 = closure_3;
                if (closure_3 != null) {
                  message = getSearchErrorReason.message;
                }
                Unknownerror = message;
                if (message == null) {
                  Unknownerror = "Unknown error";
                }
                getSearchErrorReason = function getSearchErrorReason(status) {
                  status = null;
                  if (status instanceof closure_1_0(Unknownerror[7]).APIError) {
                    status = status.status;
                  }
                  if (null != status) {
                    if (status > 0) {
                      obj = { type: constants.HTTP, code: status };
                      obj2 = { type: constants.HTTP, code: status };
                    }
                    return obj;
                  }
                  obj = { type: constants.NETWORK, code: null };
                };
                tmp18(Unknownerror, closure_1, getSearchErrorReason(closure_3), closure_0);
              } else if (arg0 === 1) {
                c7 = 3;
                throw value;
              } else if (arg0 === 2) {
                c5 = 0;
                tmp37(false);
                c7 = 3;
                obj = { value, done: true };
                return obj;
              } else {
                closure_2 = value;
                getSearchErrorReason = closure_1;
                getSearchErrorReason(fromResponse(closure_2), closure_1, closure_0);
                c5 = 1;
              }
              c5 = 0;
              tmp37(false);
              c7 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          } catch (tmp37) {
            if (0 === c5) {
              c7 = 3;
              throw tmp37;
            } else if (1 === tmp39) {
              c6 = 1;
            } else {
              c6 = 2;
            }
          }
        }
      });
      return obj(...arguments);
    }
    if (0 !== tmp.limit) {
      let tmp2 = (function request() {
        return obj(...arguments);
      })();
    }
    obj2 = {
      equalityFn(arg0, arg1) {
        const json = JSON.stringify(arg0);
        return json === JSON.stringify(arg1);
      }
    };
    closure_0 = obj.subscribe(function buildRequestBody(arg0) {
      return fromFilterStateToRequestBody(arg0, closure_0);
    }, function makeRequest(limit) {
      closure_0 = limit;
      let obj = function _request() {
        obj = onSetResponse(function*(arg0, value) {
          let Unknownerror;
          let closure_4;
          function fromResponse(skus) {
            return { skus: skus.skus, totalCount: skus.pagination.total, hasMorePages: skus.pagination.has_more, pageOffset: skus.pagination.offset, pageLimit: skus.pagination.limit };
          }
          if (c7 === 2) {
            c7 = 3;
            throw new TypeError("Generator functions may not be called on executing generators");
          } else if (tmp3 === 3) {
            if (arg0 === 1) {
              throw value;
            } else if (arg0 === 2) {
              obj3 = { value, done: true };
              return obj3;
            } else {
              return { value: "IconComponent", done: "IconComponent" };
            }
          } else {
            let c5;
            try {
              let closure_3;
              let closure_1;
              let closure_2;
              let getSearchErrorReason;
              c7 = 2;
              if (0 === c6) {
                if (arg0 === 1) {
                  c7 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c7 = 3;
                  obj4 = { value, done: true };
                  return obj4;
                } else {
                  closure_3 = tmp;
                  closure_1 = undefined;
                  closure_2 = undefined;
                  closure_0 = Unknownerror();
                  const search = limit.search;
                  let c0 = search;
                  const tmp45 = limit;
                  if (search == null) {
                    c0 = "";
                  }
                  closure_1 = c0;
                  c5 = 2;
                  obj2 = limit(closure_2_1[9]);
                  getSearchErrorReason = obj2.search(tmp45);
                  c6 = 3;
                  c7 = 1;
                  obj5 = { value: getSearchErrorReason, done: false };
                  return obj5;
                }
              } else if (1 === c6) {
                c5 = 0;
                getSearchErrorReason = tmp37(false);
                throw tmp37;
              } else {
                if (2 === c6) {
                  c5 = 1;
                  closure_3 = tmp37;
                  getSearchErrorReason = closure_3;
                  let message;
                  const tmp18 = closure_3;
                  if (closure_3 != null) {
                    message = getSearchErrorReason.message;
                  }
                  Unknownerror = message;
                  if (message == null) {
                    Unknownerror = "Unknown error";
                  }
                  getSearchErrorReason = function getSearchErrorReason(status) {
                    status = null;
                    if (status instanceof closure_1_0(Unknownerror[7]).APIError) {
                      status = status.status;
                    }
                    if (null != status) {
                      if (status > 0) {
                        obj = { type: constants.HTTP, code: status };
                        obj2 = { type: constants.HTTP, code: status };
                      }
                      return obj;
                    }
                    obj = { type: constants.NETWORK, code: null };
                  };
                  tmp18(Unknownerror, closure_1, getSearchErrorReason(closure_3), closure_0);
                } else if (arg0 === 1) {
                  c7 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c5 = 0;
                  tmp37(false);
                  c7 = 3;
                  obj = { value, done: true };
                  return obj;
                } else {
                  closure_2 = value;
                  getSearchErrorReason = closure_1;
                  getSearchErrorReason(fromResponse(closure_2), closure_1, closure_0);
                  c5 = 1;
                }
                c5 = 0;
                tmp37(false);
                c7 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              }
            } catch (tmp37) {
              if (0 === c5) {
                c7 = 3;
                throw tmp37;
              } else if (1 === tmp39) {
                c6 = 1;
              } else {
                c6 = 2;
              }
            }
          }
        });
        return obj(...arguments);
      };
      if (0 !== limit.limit) {
        const tmp = (function request() {
          return obj(...arguments);
        })();
      }
    }, obj2);
    let closure_1 = obj.subscribe((hasFilters) => hasFilters.hasFilters(), (arg0, arg1) => {
      const tmp = arg0;
      if (!tmp) {
        const tmp2 = arg1;
        if (tmp2) {
          state = state.getState();
          if (!state.userHasSelectedSort) {
            const str = state.searchQuery;
            if (state.colorFilters.size <= 0) {
              if (state.themeFilters.size <= 0) {
                let tmp7;
                if ("" === str.trim()) {
                  tmp7 = tmp6.size > 0 ? closure_1_7 : closure_1_6;
                }
                const obj = { sort: tmp7 };
                tmp5(obj);
              }
            }
            tmp7 = closure_1_8;
          }
        }
      }
    });
    return () => {
      closure_0();
      closure_1();
    };
  }, items);
}
