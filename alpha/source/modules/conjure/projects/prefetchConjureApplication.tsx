// Module ID: 10965
// Function ID: 10966
// Name: prefetchConjureApplication
// Dependencies: [5, 2172, 7738, 572, 2]
// Exports: default

// Module 10965 (prefetchConjureApplication)
import ApplicationActionCreatorsDefault from "ApplicationActionCreators" /* 7738 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ApplicationStore from "ApplicationStore" /* 2172 */;
import size from "module_2" /* 2 */;

let closure_1, closure_2;

function fetchBatch() {
  return obj(...arguments);
}
let obj = function _fetchBatch() {
  obj = _asyncToGenerator(async (applicationIds) => {
    let c4 = 0;
    let c5 = 0;
    let c3 = 0;
    return (async (arg0, value) => {
      let obj4;
      if (c5 === 2) {
        c5 = 3;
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
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              return { value, done: true };
            } else {
              closure_2 = tmp;
              closure_1 = tmp4;
              c3 = 1;
              c4 = 2;
              c5 = 1;
              const obj6 = { value: obj4.fetchApplications(applicationIds, false), done: false };
              obj4 = ApplicationActionCreatorsDefault;
              return obj6;
            }
          } else {
            if (1 === c4) {
              c3 = 0;
              const obj7 = { type: "APPLICATIONS_FETCH_FAIL", applicationIds, isTransient: true };
              const obj2 = closure_130_0(closure_130_1[3]);
              obj2.dispatch(obj7);
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              c5 = 3;
              return { value, done: true };
            } else {
              c3 = 0;
            }
            c5 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp14) {
          if (0 === c3) {
            c5 = 3;
            throw tmp14;
          } else {
            c4 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
function shouldFetch(application_id) {
  const isHydratedResult = ApplicationStore.isHydrated(application_id);
  const tmp2 = !isHydratedResult && !ApplicationStore.isFetchingApplication(application_id) && !ApplicationStore.didFetchingApplicationFail(application_id);
  return tmp2;
}
function flush() {
  let length;
  let sum;
  closure_5 = null;
  const items = [...set];
  let num = 0;
  const found = items.filter(shouldFetch);
  set.clear();
  if (0 < found.length) {
    do {
      sum = num + 50;
      let tmp4 = fetchBatch(found.slice(num, sum));
      num = sum;
      length = found.length;
    } while (sum < length);
  }
}
const set = new Set();
let closure_5 = null;
const result = size.fileFinishedImporting("modules/conjure/projects/prefetchConjureApplication.tsx");

export default function prefetchConjureApplication(application_id) {
  let timeout;
  let tmp = null != application_id;
  if (tmp) {
    const isHydratedResult = ApplicationStore.isHydrated(application_id);
    tmp = !isHydratedResult && !ApplicationStore.isFetchingApplication(application_id) && !ApplicationStore.didFetchingApplicationFail(application_id);
    !isHydratedResult && !ApplicationStore.isFetchingApplication(application_id) && !ApplicationStore.didFetchingApplicationFail(application_id);
  }
  if (tmp) {
    set.add(application_id);
    if (timeout == null) {
      const _setTimeout = setTimeout;
      timeout = setTimeout(flush, 0);
    }
  }
};
