// Module ID: 9580
// Function ID: 9581
// Name: StorefrontCollectionActionCreators
// Dependencies: [5, 2196, 8774, 8364, 1071, 9576, 5992, 9579, 572, 5916, 2]
// Exports: maybeFetchCollectionsAfter, maybeFetchCollectionsForApplication, maybeFetchCollectionsForApplicationPage, maybeFetchCollectionsWithProducts

// Module 9580 (StorefrontCollectionActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1071 */;
import StoreUtils from "StoreUtils" /* 5992 */;
import getStorefrontNativeStoreQuery from "getStorefrontNativeStoreQuery" /* 9576 */;
import StorefrontCacheUtils from "StorefrontCacheUtils" /* 9579 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import LocaleStore from "LocaleStore" /* 2196 */;
import StorefrontCollectionStore from "StorefrontCollectionStore" /* 8774 */;
import StorefrontCollectionRecord from "StorefrontCollectionRecord" /* 8364 */;
import size from "module_2" /* 2 */;

let c7, closure_4, collectionsAfterFetchState, fetchState, requestKey;

function fetchCollectionsWithProducts() {
  return obj(...arguments);
}
let obj = function _fetchCollectionsWithProducts() {
  obj = _asyncToGenerator(async (collection_ids) => {
    let closure_2;
    let closure_3;
    let closure_1 = arg1;
    let c4 = 0;
    let c5 = 0;
    const iter = (async (arg0, value) => {
      let c0;
      let includeUnpublishedProducts;
      let obj6;
      ({ collectionIds: c0, includeUnpublishedProducts } = closure_0);
      if (includeUnpublishedProducts === undefined) {
        includeUnpublishedProducts = false;
      }
      let storefrontNativeStoreQuery = closure_1;
      const flag = tmp30.includeUnpublishedCollections ?? false;
      const flag2 = tmp30.ignoreCache ?? false;
      const flag3 = tmp30.includePricing ?? false;
      if (closure_1 === undefined) {
        const obj5 = getStorefrontNativeStoreQuery;
        storefrontNativeStoreQuery = obj5.getStorefrontNativeStoreQuery();
      }
      await "format";
      const request = { url: closure_131_7.STOREFRONT_COLLECTIONS_WITH_PRODUCTS, query: obj6, rejectWithError: true };
      obj6 = { collection_ids, locale: closure_131_4.locale, with_bundled_skus: true, include_pricing: flag3, include_google_sku_ids: true, include_unpublished_products: includeUnpublishedProducts, include_unpublished_collections: flag, ignore_cache: flag2 };
      const httpGetWithCountryCodeQuery = closure_131_0(closure_131_2[6]).httpGetWithCountryCodeQuery;
      closure_131_0(closure_131_2[6]);
      const merged = Object.assign(storefrontNativeStoreQuery);
      await httpGetWithCountryCodeQuery(request);
      const collections = value.body.collections;
      return collections.map(closure_131_6.fromServer);
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
obj = function _maybeFetchCollectionsWithProducts() {
  obj = _asyncToGenerator(async function(arg0, value) {
    let c0;
    let includeUnpublishedProducts;
    let tmp25;
    let tmp3;
    let closure_0 = arg0;
    let closure_1 = value;
    if (c7 === 2) {
      c7 = 3;
      const str = "Generator functions may not be called on executing generators";
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        let obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c5;
      try {
        let closure_3;
        let flag;
        let flag2;
        let flag3;
        let storefrontNativeStoreQuery;
        let pricingKey;
        let collectionIds;
        let collections;
        c7 = 2;
        let tmp4 = c6;
        if (0 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_3 = tmp;
            let closure_2 = tmp4;
            c0 = undefined;
            includeUnpublishedProducts = undefined;
            flag = undefined;
            flag2 = undefined;
            flag3 = undefined;
            let flag4;
            ({ collectionIds: c0, includeUnpublishedProducts } = closure_0);
            if (includeUnpublishedProducts === undefined) {
              includeUnpublishedProducts = false;
            }
            flag = tmp56.includeUnpublishedCollections ?? false;
            flag2 = tmp56.ignoreCache ?? false;
            flag3 = tmp56.includePricing ?? false;
            let obj4 = closure_1;
            if (closure_1 === undefined) {
              obj4 = {};
            }
            flag4 = obj4.retryAfterError ?? false;
            storefrontNativeStoreQuery = undefined;
            pricingKey = undefined;
            collectionIds = undefined;
            collections = undefined;
            c6 = 1;
            c7 = 1;
            return { value: "format", done: null };
          }
        } else {
          if (1 === tmp4) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              const obj6 = { value, done: true };
              return obj6;
            } else {
              const obj13 = closure_131_0(closure_131_2[5]);
              storefrontNativeStoreQuery = obj13.getStorefrontNativeStoreQuery();
              const obj14 = closure_131_0(closure_131_2[5]);
              pricingKey = obj14.getStorefrontPricingKey(storefrontNativeStoreQuery);
              collectionIds = c0.filter((item) => {
                if (Boolean(item)) {
                  fetchState = fetchState.getFetchState(item);
                  let tmp3 = !closure_1_5;
                  if (closure_1_5) {
                    tmp3 = "error" !== fetchState;
                  }
                  let tmp4 = !tmp3;
                  if (tmp3) {
                    let tmp6 = !needsPricing;
                    if (needsPricing) {
                      tmp6 = "success" !== fetchState;
                    }
                    if (!tmp6) {
                      tmp6 = !obj.hasPricingCoverage(item);
                    }
                    if (!tmp6) {
                      tmp6 = obj.getPricingKey(item) === pricingKey;
                    }
                    let shouldRefetchEntryResult = !tmp6;
                    if (tmp6) {
                      const obj2 = { fetchState, fetchedAt: fetchState.getFetchedAt(item), needsPricing, hasPricingCoverage: fetchState.hasPricingCoverage(item) };
                      const shouldRefetchEntry = closure_0(closure_2[7]).shouldRefetchEntry;
                      closure_0(closure_2[7]);
                      shouldRefetchEntryResult = shouldRefetchEntry(obj2);
                    }
                    tmp4 = shouldRefetchEntryResult;
                  }
                  return tmp4;
                } else {
                  return false;
                }
              });
              if (0 !== collectionIds.length) {
                c5 = 1;
                const obj7 = { type: "STOREFRONT_COLLECTIONS_WITH_PRODUCTS_FETCH", collectionIds, includePricing: flag3 };
                const obj5 = closure_131_1(closure_131_2[8]);
                obj5.dispatch(obj7);
                const obj8 = { collectionIds, includeUnpublishedProducts, includeUnpublishedCollections: flag, ignoreCache: flag2, includePricing: flag3 };
                c6 = 3;
                c7 = 1;
                const obj9 = { value: closure_131_8(obj8, storefrontNativeStoreQuery), done: false };
                return obj9;
              }
            }
          } else if (2 === tmp4) {
            c5 = 0;
            let closure_10 = closure_4;
            const obj10 = { type: "STOREFRONT_COLLECTIONS_WITH_PRODUCTS_FETCH_FAILURE", collectionIds, apiError: tmp25 };
            const dispatch = closure_131_1(closure_131_2[8]).dispatch;
            const self = this;
            const self2 = this;
            const tmp20 = closure_131_1(closure_131_2[8]);
            tmp25 = new closure_131_1(closure_131_2[9])(closure_10);
            dispatch(obj10);
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 0;
            c7 = 3;
            const obj11 = { value, done: true };
            return obj11;
          } else {
            let tmp6 = closure_3;
            collections = value;
            obj = closure_131_1(closure_131_2[8]);
            const obj12 = { type: "STOREFRONT_COLLECTIONS_WITH_PRODUCTS_FETCH_SUCCESS", collectionIds, collections, includePricing: flag3, pricingKey };
            obj.dispatch(obj12);
            c5 = 0;
          }
          c7 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp42) {
        closure_4 = tmp42;
        if (0 === c5) {
          c7 = 3;
          throw tmp42;
        } else {
          c6 = 2;
        }
      }
    }
  });
  return obj(...arguments);
};
function getCollectionListKey(memo, storefrontPricingKey) {
  let applicationId;
  let useShopOrdering;
  ({ applicationId, useShopOrdering } = memo);
  if (useShopOrdering === undefined) {
    useShopOrdering = true;
  }
  let flag = memo.includeUnpublishedProducts;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = memo.includeUnpublishedCollections;
  if (flag2 === undefined) {
    flag2 = false;
  }
  if (storefrontPricingKey === undefined) {
    obj = getStorefrontNativeStoreQuery;
    storefrontPricingKey = obj.getStorefrontPricingKey();
  }
  return "" + applicationId + ":" + useShopOrdering + ":" + flag + ":" + flag2 + ":" + storefrontPricingKey;
}
function getCollectionPageKey(includeUnpublishedProducts, arg1) {
  let applicationId;
  let useShopOrdering;
  let storefrontPricingKey = arg1;
  if (arg1 === undefined) {
    obj = getStorefrontNativeStoreQuery;
    storefrontPricingKey = obj.getStorefrontPricingKey();
  }
  ({ applicationId, useShopOrdering } = includeUnpublishedProducts);
  if (useShopOrdering === undefined) {
    useShopOrdering = true;
  }
  let flag = includeUnpublishedProducts.includeUnpublishedProducts;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = includeUnpublishedProducts.includeUnpublishedCollections;
  if (flag2 === undefined) {
    flag2 = false;
  }
  if (storefrontPricingKey === undefined) {
    const obj2 = getStorefrontNativeStoreQuery;
    storefrontPricingKey = obj2.getStorefrontPricingKey();
  }
  return "" + "" + applicationId + ":" + useShopOrdering + ":" + flag + ":" + flag2 + ":" + storefrontPricingKey + ":" + includeUnpublishedProducts.offset + ":" + includeUnpublishedProducts.limit;
}
obj = function _maybeFetchCollectionsForApplicationPage() {
  obj = _asyncToGenerator(async function(arg0, value) {
    let collections;
    let obj10;
    let tmp16;
    let closure_0 = arg0;
    let closure_1 = value;
    if (c7 === 2) {
      c7 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c5;
      try {
        let flag;
        let applicationId;
        let offset;
        let limit;
        let useShopOrdering;
        let use_shop_ordering;
        let closure_7;
        let include_unpublished_products;
        let closure_9;
        let include_unpublished_collections;
        let ignoreCache;
        let ignore_cache;
        let storefrontNativeStoreQuery;
        let pricingKey;
        let pageKey;
        let listKey;
        let collectionPageFetchState;
        let collectionPageFetchedAt;
        let TWELVE_HOURS_MS;
        let closure_20;
        c7 = 2;
        if (0 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            let closure_3 = tmp;
            let closure_2 = tmp4;
            flag = undefined;
            let obj7 = closure_1;
            if (closure_1 === undefined) {
              obj7 = {};
            }
            flag = obj7.retryAfterError ?? false;
            applicationId = undefined;
            offset = undefined;
            limit = undefined;
            useShopOrdering = undefined;
            use_shop_ordering = undefined;
            closure_7 = undefined;
            include_unpublished_products = undefined;
            closure_9 = undefined;
            include_unpublished_collections = undefined;
            ignoreCache = undefined;
            ignore_cache = undefined;
            storefrontNativeStoreQuery = undefined;
            pricingKey = undefined;
            pageKey = undefined;
            listKey = undefined;
            collectionPageFetchState = undefined;
            collectionPageFetchedAt = undefined;
            TWELVE_HOURS_MS = undefined;
            closure_20 = undefined;
            c6 = 1;
            c7 = 1;
            return { value: "format", done: null };
          }
        } else {
          if (1 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              const obj8 = { value, done: true };
              return obj8;
            } else {
              applicationId = closure_0.applicationId;
              offset = closure_0.offset;
              limit = closure_0.limit;
              useShopOrdering = closure_0.useShopOrdering;
              const tmp20 = undefined === useShopOrdering || useShopOrdering;
              use_shop_ordering = tmp20;
              closure_7 = closure_0.includeUnpublishedProducts;
              const tmp24 = undefined !== closure_7 && closure_7;
              include_unpublished_products = tmp24;
              closure_9 = closure_0.includeUnpublishedCollections;
              const tmp29 = undefined !== closure_9 && closure_9;
              include_unpublished_collections = tmp29;
              ignoreCache = closure_0.ignoreCache;
              const tmp34 = undefined !== ignoreCache && ignoreCache;
              ignore_cache = tmp34;
              const _Boolean = Boolean;
              if (Boolean(applicationId)) {
                const obj3 = closure_131_0(closure_131_2[5]);
                storefrontNativeStoreQuery = obj3.getStorefrontNativeStoreQuery();
                const obj4 = closure_131_0(closure_131_2[5]);
                pricingKey = obj4.getStorefrontPricingKey(storefrontNativeStoreQuery);
                pageKey = closure_131_12(closure_0, pricingKey);
                listKey = closure_131_11(closure_0, pricingKey);
                collectionPageFetchState = closure_131_5.getCollectionPageFetchState(pageKey);
                if ("loading" !== collectionPageFetchState) {
                  collectionPageFetchedAt = closure_131_5.getCollectionPageFetchedAt(pageKey);
                  const tmp58 = ignore_cache;
                  if (!tmp58) {
                    if (null != collectionPageFetchedAt) {
                      const tmp121 = flag;
                      if (!tmp121) {
                        if ("error" === collectionPageFetchState) {
                          TWELVE_HOURS_MS = closure_131_0(closure_131_2[7]).ERROR_STALE_THRESHOLD_MS;
                        } else {
                          TWELVE_HOURS_MS = closure_131_0(closure_131_2[7]).TWELVE_HOURS_MS;
                        }
                        const _Date = Date;
                        if (Date.now() - collectionPageFetchedAt <= TWELVE_HOURS_MS) {
                          c7 = 3;
                          return { value: "IconComponent", done: "IconComponent" };
                        }
                      }
                    }
                  }
                  c5 = 1;
                  const obj9 = { type: "STOREFRONT_COLLECTIONS_FOR_APPLICATION_PAGE_FETCH", pageKey };
                  const obj5 = closure_131_1(closure_131_2[8]);
                  obj5.dispatch(obj9);
                  const request = { url: closure_131_7.STOREFRONT_COLLECTIONS_FOR_APPLICATION, query: obj10, rejectWithError: true };
                  obj10 = { application_id: applicationId, use_shop_ordering, offset, limit, include_pricing: true, locale: closure_131_4.locale, with_bundled_skus: true, include_google_sku_ids: true, include_unpublished_products, include_unpublished_collections, ignore_cache };
                  const httpGetWithCountryCodeQuery = closure_131_0(closure_131_2[6]).httpGetWithCountryCodeQuery;
                  const tmp80 = closure_131_0(closure_131_2[6]);
                  const merged = Object.assign(storefrontNativeStoreQuery);
                  c6 = 3;
                  c7 = 1;
                  const obj11 = { value: httpGetWithCountryCodeQuery(request), done: false };
                  return obj11;
                }
              }
            }
          } else if (2 === c6) {
            c5 = 0;
            let closure_21 = closure_4;
            const obj12 = { type: "STOREFRONT_COLLECTIONS_FOR_APPLICATION_PAGE_FETCH_FAILURE", pageKey, apiError: tmp16 };
            const dispatch = closure_131_1(closure_131_2[8]).dispatch;
            const self = this;
            const self2 = this;
            const tmp11 = closure_131_1(closure_131_2[8]);
            tmp16 = new closure_131_1(closure_131_2[9])(closure_21);
            dispatch(obj12);
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 0;
            c7 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            closure_20 = value;
            const obj13 = { type: "STOREFRONT_COLLECTIONS_FOR_APPLICATION_PAGE_FETCH_SUCCESS", pageKey, listKey, applicationId, collections: collections.map(closure_131_6.fromServer), total: closure_20.body.total, pricingKey };
            collections = closure_20.body.collections;
            const dispatch2 = closure_131_1(closure_131_2[8]).dispatch;
            const tmp105 = closure_131_1(closure_131_2[8]);
            dispatch2(obj13);
            c5 = 0;
          }
          c7 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp93) {
        closure_4 = tmp93;
        if (0 === c5) {
          c7 = 3;
          throw tmp93;
        } else {
          c6 = 2;
        }
      }
    }
  });
  return obj(...arguments);
};
function getCollectionsAfterKey(includeUnpublishedCollections) {
  let anchorCollectionId;
  let applicationId;
  let includeUnpublishedProducts;
  let limit;
  ({ applicationId, anchorCollectionId, limit, includeUnpublishedProducts } = includeUnpublishedCollections);
  if (includeUnpublishedProducts === undefined) {
    includeUnpublishedProducts = false;
  }
  let flag = includeUnpublishedCollections.includeUnpublishedCollections;
  if (flag === undefined) {
    flag = false;
  }
  return "" + applicationId + ":after:" + anchorCollectionId + ":" + limit + ":" + includeUnpublishedProducts + ":" + flag;
}
obj = function _maybeFetchCollectionsAfter() {
  let constants;
  let locale;
  obj = _asyncToGenerator(async (requestKey) => {
    let c5 = 0;
    let c6 = 0;
    let c4 = 0;
    return (async function(arg0, value) {
      let anchorCollectionId;
      let applicationId;
      let collections;
      let includeUnpublishedProducts;
      let obj7;
      let obj8;
      let tmp25;
      if (c6 === 2) {
        c6 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c6 = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              return { value, done: true };
            } else {
              closure_2 = tmp;
              requestKey = undefined;
              body = undefined;
              ({ applicationId, anchorCollectionId, includeUnpublishedProducts } = requestKey);
              let tmp28 = undefined !== includeUnpublishedProducts;
              const limit = requestKey.limit;
              if (tmp28) {
                tmp28 = includeUnpublishedProducts;
              }
              const includeUnpublishedCollections = tmp54.includeUnpublishedCollections;
              const ignoreCache = tmp54.ignoreCache;
              const _Boolean = Boolean;
              const tmp29 = undefined !== includeUnpublishedCollections && includeUnpublishedCollections;
              if (Boolean(applicationId)) {
                const _Boolean2 = Boolean;
                if (Boolean(anchorCollectionId)) {
                  const tmp32 = getCollectionsAfterKey(requestKey);
                  requestKey = tmp32;
                  const obj4 = collectionsAfterFetchState;
                  collectionsAfterFetchState = collectionsAfterFetchState.getCollectionsAfterFetchState(tmp32);
                  if ("loading" !== collectionsAfterFetchState) {
                    const collectionsAfterFetchedAt = obj4.getCollectionsAfterFetchedAt(tmp32);
                    if (!(undefined !== ignoreCache && ignoreCache)) {
                      if (null != collectionsAfterFetchedAt) {
                        let TWELVE_HOURS_MS;
                        if ("error" === collectionsAfterFetchState) {
                          TWELVE_HOURS_MS = StorefrontCacheUtils.ERROR_STALE_THRESHOLD_MS;
                        } else {
                          TWELVE_HOURS_MS = StorefrontCacheUtils.TWELVE_HOURS_MS;
                        }
                        const _Date = Date;
                        if (Date.now() - collectionsAfterFetchedAt <= TWELVE_HOURS_MS) {
                          c6 = 3;
                          return { value: "IconComponent", done: "IconComponent" };
                        }
                      }
                    }
                    c4 = 1;
                    const obj6 = { type: "STOREFRONT_COLLECTIONS_AFTER_FETCH", requestKey: tmp32 };
                    const obj5 = DispatcherDefault;
                    obj5.dispatch(obj6);
                    const request = { url: constants.STOREFRONT_COLLECTIONS_FOR_APPLICATION, query: obj8, rejectWithError: true };
                    c5 = 2;
                    c6 = 1;
                    obj8 = { application_id: applicationId, use_shop_ordering: true, anchor_collection_id: anchorCollectionId, limit, include_products: false, include_pricing: false, include_google_sku_ids: false, locale: locale.locale, include_unpublished_products: tmp28, include_unpublished_collections: tmp29, ignore_cache: undefined !== ignoreCache && ignoreCache };
                    const obj9 = { value: obj7.httpGetWithCountryCodeQuery(request), done: false };
                    obj7 = StoreUtils;
                    return obj9;
                  }
                }
              }
            }
          } else if (1 === c5) {
            c4 = 0;
            closure_2 = closure_3;
            const obj10 = { type: "STOREFRONT_COLLECTIONS_AFTER_FETCH_FAILURE", requestKey, apiError: tmp25 };
            const dispatch2 = closure_130_1(closure_130_2[8]).dispatch;
            const self = this;
            const self2 = this;
            closure_130_1(closure_130_2[8]);
            tmp25 = new closure_130_1(closure_130_2[9])(closure_2);
            dispatch2(obj10);
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c6 = 3;
            return { value, done: true };
          } else {
            body = value;
            obj = { type: "STOREFRONT_COLLECTIONS_AFTER_FETCH_SUCCESS", requestKey, collections: collections.map(closure_130_6.fromServer) };
            collections = body.body.collections;
            const dispatch = closure_130_1(closure_130_2[8]).dispatch;
            closure_130_1(closure_130_2[8]);
            dispatch(obj);
            c4 = 0;
          }
          c6 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } catch (tmp46) {
          closure_3 = tmp46;
          if (0 === c4) {
            c6 = 3;
            throw tmp46;
          } else {
            c5 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _maybeFetchCollectionsForApplication() {
  obj = _asyncToGenerator(async function(arg0, value) {
    let c0;
    let c4;
    let collections;
    let includePricing;
    let includeUnpublishedProducts;
    let obj8;
    let tmp16;
    let closure_0 = arg0;
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let skuTypes;
      try {
        let applicationId;
        let flag;
        let flag2;
        let fetchStateForApplication;
        let fetchedAtForApplication;
        let TWELVE_HOURS_MS;
        let fetchParamsForApplication;
        let body;
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_2 = tmp;
            let closure_1 = tmp4;
            applicationId = undefined;
            includeUnpublishedProducts = undefined;
            flag = undefined;
            flag2 = undefined;
            skuTypes = undefined;
            includePricing = undefined;
            ({ applicationId: c0, includeUnpublishedProducts } = closure_0);
            if (includeUnpublishedProducts === undefined) {
              includeUnpublishedProducts = false;
            }
            flag = tmp98.includeUnpublishedCollections ?? false;
            flag2 = tmp98.ignoreCache ?? false;
            ({ skuTypes: c4, includePricing } = closure_0);
            if (includePricing === undefined) {
              includePricing = false;
            }
            fetchStateForApplication = undefined;
            fetchedAtForApplication = undefined;
            TWELVE_HOURS_MS = undefined;
            fetchParamsForApplication = undefined;
            body = undefined;
            c5 = 1;
            c6 = 1;
            return { value: "format", done: null };
          }
        } else {
          if (1 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              const obj5 = { value, done: true };
              return obj5;
            } else {
              const _Boolean = Boolean;
              if (Boolean(applicationId)) {
                fetchStateForApplication = closure_130_5.getFetchStateForApplication(applicationId);
                if ("loading" !== fetchStateForApplication) {
                  let obj10;
                  let obj11;
                  fetchedAtForApplication = closure_130_5.getFetchedAtForApplication(applicationId);
                  if (null != fetchedAtForApplication) {
                    if ("error" === fetchStateForApplication) {
                      TWELVE_HOURS_MS = closure_130_0(closure_130_2[7]).ERROR_STALE_THRESHOLD_MS;
                    } else {
                      TWELVE_HOURS_MS = closure_130_0(closure_130_2[7]).TWELVE_HOURS_MS;
                    }
                    const _Date = Date;
                    if (Date.now() - fetchedAtForApplication <= TWELVE_HOURS_MS) {
                      fetchParamsForApplication = closure_130_5.getFetchParamsForApplication(applicationId);
                      if ("error" !== fetchStateForApplication) {
                        if (null != fetchParamsForApplication) {
                          const obj6 = { includePricing, skuTypes };
                        }
                      }
                      c6 = 3;
                      return { value: "IconComponent", done: "IconComponent" };
                    }
                  }
                  skuTypes = 1;
                  const obj7 = { type: "STOREFRONT_COLLECTIONS_FOR_APPLICATION_FETCH", applicationId };
                  const obj4 = closure_130_1(closure_130_2[8]);
                  obj4.dispatch(obj7);
                  const request = { url: closure_130_7.STOREFRONT_COLLECTIONS_FOR_APPLICATION, query: obj8, rejectWithError: true };
                  obj8 = { application_id: applicationId, locale: closure_130_4.locale, with_bundled_skus: true, include_google_sku_ids: true, include_unpublished_products: includeUnpublishedProducts, include_unpublished_collections: flag, ignore_cache: flag2 };
                  const httpGetWithCountryCodeQuery = closure_130_0(closure_130_2[6]).httpGetWithCountryCodeQuery;
                  const tmp55 = closure_130_0(closure_130_2[6]);
                  if (null != skuTypes) {
                    const obj9 = { sku_types: skuTypes };
                    obj10 = obj9;
                  } else {
                    obj10 = {};
                  }
                  const merged = Object.assign(obj10);
                  const tmp69 = includePricing;
                  if (tmp69) {
                    obj11 = { include_pricing: true };
                  } else {
                    obj11 = {};
                  }
                  const merged1 = Object.assign(obj11);
                  c5 = 3;
                  c6 = 1;
                  const obj12 = { value: httpGetWithCountryCodeQuery(request), done: false };
                  return obj12;
                }
              }
            }
          } else if (2 === c5) {
            skuTypes = 0;
            let closure_11 = closure_3;
            const obj13 = { type: "STOREFRONT_COLLECTIONS_FOR_APPLICATION_FETCH_FAILURE", applicationId, apiError: tmp16 };
            const dispatch = closure_130_1(closure_130_2[8]).dispatch;
            const self = this;
            const self2 = this;
            const tmp11 = closure_130_1(closure_130_2[8]);
            tmp16 = new closure_130_1(closure_130_2[9])(closure_11);
            dispatch(obj13);
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            skuTypes = 0;
            c6 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            body = value;
            const obj14 = { type: "STOREFRONT_COLLECTIONS_FOR_APPLICATION_FETCH_SUCCESS", applicationId, collections: collections.map(closure_130_6.fromServer), includePricing, skuTypes };
            collections = body.body.collections;
            const dispatch2 = closure_130_1(closure_130_2[8]).dispatch;
            const tmp85 = closure_130_1(closure_130_2[8]);
            dispatch2(obj14);
            skuTypes = 0;
          }
          c6 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp73) {
        closure_3 = tmp73;
        if (0 === skuTypes) {
          c6 = 3;
          throw tmp73;
        } else {
          c5 = 2;
        }
      }
    }
  });
  return obj(...arguments);
};
const Endpoints = Constants.Endpoints;
const result = size.fileFinishedImporting("modules/storefront/StorefrontCollectionActionCreators.tsx");

export { fetchCollectionsWithProducts };
export function maybeFetchCollectionsWithProducts() {
  return obj(...arguments);
}
export { getCollectionListKey };
export { getCollectionPageKey };
export function maybeFetchCollectionsForApplicationPage() {
  return obj(...arguments);
}
export { getCollectionsAfterKey };
export function maybeFetchCollectionsAfter() {
  return obj(...arguments);
}
export function maybeFetchCollectionsForApplication() {
  return obj(...arguments);
}
