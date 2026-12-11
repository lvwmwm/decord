// Module ID: 20391
// Function ID: 20392
// Name: resolveStorefrontCodedLink
// Dependencies: [32, 5, 6628, 13048, 5883, 5863, 11904, 11905, 10420, 572, 10421, 2]
// Exports: default

// Module 20391 (resolveStorefrontCodedLink)
import _slicedToArray from "_slicedToArray" /* 32 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import SKUStore from "SKUStore" /* 6628 */;
import size from "module_2" /* 2 */;

let c1, c4, closure_2;

const set = new Set();
let result = size.fileFinishedImporting("modules/slayer_storefront/resolveStorefrontCodedLink.tsx");

export default function resolveStorefrontCodedLink(arg0, code) {
  let obj3;
  const f122071 = function*(arg0, value) {
    if (c4 === 2) {
      c4 = 3;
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
      let c3;
      try {
        c4 = 2;
        if (0 === c1) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_0 = tmp;
            c3 = 1;
            c1 = 2;
            c4 = 1;
            const obj4 = { value: v1(), done: false };
            return obj4;
          }
        } else if (1 === tmp4) {
          c3 = 0;
          set.delete(closure_128_0);
          throw closure_2;
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 0;
          set.delete(closure_128_0);
          c4 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          c3 = 0;
          set.delete(closure_128_0);
          c4 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp20) {
        closure_2 = tmp20;
        if (0 === c3) {
          c4 = 3;
          throw tmp20;
        } else {
          c1 = 1;
        }
      }
    }
  };
  const tmp = obj3;
  const tmp2 = dependencyMap;
  let obj = obj3(5883);
  const result = obj.parseStorefrontCodedLink(code);
  if (null != result) {
    let skuId;
    if (arg0 === tmp(5863).CodedLinkType.SOCIAL_LAYER_STOREFRONT_APP) {
      let obj2 = { type: "application", applicationId: result.scopeId };
      obj3 = obj2;
    } else {
      obj3 = { type: "guild", guildId: result.scopeId };
    }
    if (result.skuIds.length > 1) {
      const tmpResult = tmp(11904);
      if (tmpResult.getIsEligibleForSocialLayerStorefrontMobileEmbed({ location: "resolveStorefrontCodedLink" })) {
        const tmpResult5 = tmp(11905);
        if (tmpResult5.getIsEligibleForSocialLayerStorefrontMobileMultiSkuEmbed({ location: "resolveStorefrontCodedLink" })) {
          const _HermesInternal = HermesInternal;
          const combined = "" + arg0 + ":" + result.scopeId;
          let tmp14 = _asyncToGenerator;
          skuId = _asyncToGenerator(async (arg0, value) => {
            let v3;
            if (obj3 === 2) {
              obj3 = 3;
              throw new TypeError("Generator functions may not be called on executing generators");
            } else if (tmp2 === 3) {
              if (arg0 === 1) {
                throw value;
              } else if (arg0 === 2) {
                const obj2 = { value, done: true };
                return obj2;
              } else {
                return { value: "IconComponent", done: "IconComponent" };
              }
            } else {
              try {
                obj3 = 2;
                if (0 === c1) {
                  if (arg0 === 1) {
                    obj3 = 3;
                    throw value;
                  } else if (arg0 === 2) {
                    obj3 = 3;
                    const obj4 = { value, done: true };
                    return obj4;
                  } else if ("application" === obj3.type) {
                    c1 = 2;
                    const obj5 = obj3(dependencyMap[8]);
                    obj3 = 1;
                    const obj6 = { value: obj5.fetchSocialLayerStorefrontForApplication(obj3.applicationId, { eager: false }), done: false };
                    return obj6;
                  } else {
                    obj3(dependencyMap[8]);
                    c1 = 1;
                    obj3 = 1;
                    const obj7 = { value: obj3.fetchSocialLayerStorefront(obj3.guildId, { eager: false }), done: false };
                    return obj7;
                  }
                } else {
                  if (1 === tmp3) {
                    if (arg0 === 1) {
                      obj3 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      obj3 = 3;
                      const obj8 = { value, done: true };
                      return obj8;
                    }
                  } else if (arg0 === 1) {
                    obj3 = 3;
                    throw value;
                  } else if (arg0 === 2) {
                    obj3 = 3;
                    const obj = { value, done: true };
                    return obj;
                  }
                  obj3 = 3;
                  return { value: "IconComponent", done: "IconComponent" };
                }
              } catch (tmp8) {
                obj3 = 3;
                throw tmp8;
              }
            }
          });
          const obj10 = set;
          if (!set.has(combined)) {
            obj10.add(combined);
            const tmpResult6 = tmp(13048);
            const result1 = tmpResult6.queueMessageLinkFetch(tmp14(f122071));
          }
        }
      }
    } else {
      skuId = _slicedToArray(result.skuIds, 1)[0];
      const tmp4 = null != SKUStore.get(skuId) || obj12.isFetching(skuId) || obj12.didFetchingSkuFail(skuId);
      if (!tmp4) {
        const tmp6 = skuId(572);
        let obj4 = { type: "STORE_LISTINGS_FETCH_START", skuId, withGoogleSkuIds: skuId(10421)().withGoogleSkuIds };
        const dispatch = tmp6.dispatch;
        dispatch(obj4);
        const items = [skuId];
        const tmpResult7 = tmp(5883);
        const storefrontCodedLink = tmpResult7.makeStorefrontCodedLink(items, result.scopeId);
        skuId = _asyncToGenerator(async (arg0, value) => {
          let v1;
          let v3;
          if (obj3 === 2) {
            obj3 = 3;
            throw new TypeError("Generator functions may not be called on executing generators");
          } else if (tmp2 === 3) {
            if (arg0 === 1) {
              throw value;
            } else if (arg0 === 2) {
              const obj2 = { value, done: true };
              return obj2;
            } else {
              return { value: "IconComponent", done: "IconComponent" };
            }
          } else {
            try {
              obj3 = 2;
              if (0 === skuId) {
                if (arg0 === 1) {
                  obj3 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  obj3 = 3;
                  const obj4 = { value, done: true };
                  return obj4;
                } else {
                  const tmp14 = skuId(dependencyMap[10])();
                  if ("application" === obj3.type) {
                    skuId = 2;
                    const obj5 = obj3(dependencyMap[8]);
                    obj3 = 1;
                    const obj6 = { value: obj5.fetchSocialLayerStorefrontSkuForApplication(obj3.applicationId, first, tmp14), done: false };
                    return obj6;
                  } else {
                    obj3(dependencyMap[8]);
                    skuId = 1;
                    obj3 = 1;
                    const obj7 = { value: obj3.fetchSocialLayerStorefrontSku(obj3.guildId, first, tmp14), done: false };
                    return obj7;
                  }
                }
              } else {
                if (1 === tmp3) {
                  if (arg0 === 1) {
                    obj3 = 3;
                    throw value;
                  } else if (arg0 === 2) {
                    obj3 = 3;
                    const obj8 = { value, done: true };
                    return obj8;
                  }
                } else if (arg0 === 1) {
                  obj3 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  obj3 = 3;
                  const obj = { value, done: true };
                  return obj;
                }
                obj3 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              }
            } catch (tmp8) {
              obj3 = 3;
              throw tmp8;
            }
          }
        });
        let obj6 = set;
        const tmp9 = _asyncToGenerator;
        if (!set.has(storefrontCodedLink)) {
          obj6.add(storefrontCodedLink);
          const tmpResult8 = tmp(13048);
          const result2 = tmpResult8.queueMessageLinkFetch(tmp9(f122071));
        }
      }
    }
  }
};
