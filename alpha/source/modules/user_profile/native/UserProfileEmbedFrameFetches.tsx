// Module ID: 12164
// Function ID: 12165
// Name: UserProfileEmbedFrameFetches
// Dependencies: [5, 8422, 12165, 12162, 8421, 2]

// Module 12164 (UserProfileEmbedFrameFetches)
import getUserProfileEmbedProfileFrame from "getUserProfileEmbedProfileFrame" /* 12162 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import CollectiblesCategoryStore from "CollectiblesCategoryStore" /* 8422 */;
import size from "module_2" /* 2 */;

let c1, c2, c4, closure_2, wantedSkuIds;

let obj = function _fetchUnloadedFrame() {
  let productFetchBackedOff;
  obj = _asyncToGenerator(async (arg0, value) => {
    let tmp11Result;
    let closure_0 = arg0;
    if (c1 === 2) {
      c1 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: "+95" };
      }
    } else {
      try {
        c1 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c1 = 3;
            throw value;
          } else if (arg0 === 2) {
            c1 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            const obj6 = getUserProfileEmbedProfileFrame;
            let result = null != obj6.getUserProfileEmbedProfileFrame(closure_0);
            const tmp11 = require;
            const tmp12 = dependencyMap;
            if (!result) {
              result = productFetchBackedOff.isProductFetchBackedOff(tmp10);
            }
            if (!result) {
              c2 = 1;
              c1 = 1;
              const obj4 = { value: tmp11Result.maybeFetchCollectiblesProduct(closure_0), done: false };
              tmp11Result = tmp11(tmp12[4]);
              return obj4;
            }
          }
        } else if (arg0 === 1) {
          c1 = 3;
          throw value;
        } else if (arg0 === 2) {
          c1 = 3;
          obj = { value, done: true };
          return obj;
        }
        c1 = 3;
        return { value: "JSON", done: "+95" };
      } catch (tmp6) {
        c1 = 3;
        throw tmp6;
      }
    }
  });
  return obj(...arguments);
};
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfileEmbedFrameFetches.tsx");
class UserProfileEmbedFrameFetches {
  constructor() {
    const merged = Object.assign({ queuedSkuIds: null, wantedSkuIds: null, controller: null });
    merged[0] = new Set();
    new Set();
    merged[1] = new Set();
    new Set();
    const abortController = new AbortController();
    merged[2] = abortController;
    return merged;
  }
  queue(items) {
    const self = this;
    this.wantedSkuIds = new Set(items);
    new Set(items);
    const iter = items[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp3 = nextResult;
      let queuedSkuIds = self.queuedSkuIds;
      if (!queuedSkuIds.has(nextResult)) {
        let queuedSkuIds2 = self.queuedSkuIds;
        let addResult = queuedSkuIds2.add(tmp3);
        let inTurn = self.fetchInTurn(tmp3);
      }
      continue;
    }
  }
  cancel() {
    const controller = this.controller;
    controller.abort();
  }
  fetchInTurn(arg0) {
    let closure_0 = arg0;
    const self = this;
    return (async (arg0, value) => {
      let tmp;
      if (c4 === 2) {
        c4 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "JSON", done: "+95" };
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
              const obj4 = { value, done: true };
              return obj4;
            } else {
              c3 = 2;
              const obj2 = tmp(c1[2]);
              c1 = 3;
              c4 = 1;
              const obj5 = {
                value: obj2.queueProfileFrameFetch(() => {
                          let resolved;
                          function fetchUnloadedFrame() {
                            return closure_1_4(...arguments);
                          }
                          wantedSkuIds = wantedSkuIds.wantedSkuIds;
                          const tmp = closure_1_0;
                          if (wantedSkuIds.has(closure_1_0)) {
                            resolved = fetchUnloadedFrame(tmp);
                          } else {
                            resolved = Promise.resolve();
                          }
                          return resolved;
                        }, self.controller.signal),
                done: false
              };
              return obj5;
            }
          } else if (1 === c1) {
            c3 = 0;
            const queuedSkuIds3 = closure_128_1.queuedSkuIds;
            queuedSkuIds3.delete(closure_128_0);
            throw closure_2;
          } else {
            if (2 === c1) {
              c3 = 1;
            } else if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              const queuedSkuIds = closure_128_1.queuedSkuIds;
              queuedSkuIds.delete(closure_128_0);
              c4 = 3;
              obj = { value, done: true };
              return obj;
            } else {
              c3 = 1;
            }
            c3 = 0;
            const queuedSkuIds2 = closure_128_1.queuedSkuIds;
            queuedSkuIds2.delete(closure_128_0);
            c4 = 3;
            return { value: "JSON", done: "+95" };
          }
        } catch (tmp22) {
          closure_2 = tmp22;
          if (0 === c3) {
            c4 = 3;
            throw tmp22;
          } else if (1 === tmp24) {
            c1 = 1;
          } else {
            c1 = 2;
          }
        }
      }
    })();
  }
}
const prototype = UserProfileEmbedFrameFetches.prototype;

export default UserProfileEmbedFrameFetches;
