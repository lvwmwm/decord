// Module ID: 10821
// Function ID: 10822
// Name: useConjureRemixPermissions
// Dependencies: [5, 32, 19, 2171, 5425, 504, 10822, 7667, 7813, 7815, 2]
// Exports: default

// Module 10821 (useConjureRemixPermissions)
import conjureBotPermissions from "conjureBotPermissions" /* 7815 */;
import conjureRemixApprovablePermissions from "conjureRemixApprovablePermissions" /* 10822 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import ApplicationStore from "ApplicationStore" /* 2171 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5425 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const conjureRemixApprovablePermissionsDefault = conjureRemixApprovablePermissions;
let _require, c1, c4, c5, closure_0;

let react = react_mod;
const result = size.fileFinishedImporting("modules/conjure/remix/useConjureRemixPermissions.tsx");

export default function useConjureRemixPermissions(arg0) {
  let closure_5;
  let first;
  let items10;
  let stateFromStores2;
  let stateFromStores3;
  _require = arg0;
  let obj = require("get initialized");
  let items = [ConjureProjectStore];
  const items1 = [arg0];
  const stateFromStores = obj.useStateFromStores(items, () => {
    const obj = conjureRemixApprovablePermissions;
    return obj.conjureRemixPublicApplicationId(closure_0);
  }, items1);
  let tmp2 = stateFromStores2(react.useState(null), 2);
  first = tmp2[0];
  let closure_3 = tmp2[1];
  const items2 = [stateFromStores];
  const effect = react.useEffect(() => {
    function fetch(arg0) {
      return obj(...arguments);
    }
    let obj = function _fetch() {
      obj = _asyncToGenerator(async (arg0, value) => {
        let obj2;
        let v0;
        closure_0 = arg0;
        if (c5 === 2) {
          c5 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp3 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj3 = { value, done: true };
            return obj3;
          } else {
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else {
          let c3;
          try {
            c5 = 2;
            if (0 === c4) {
              if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c5 = 3;
                const obj4 = { value, done: true };
                return obj4;
              } else {
                let closure_2 = tmp;
                let closure_1 = tmp4;
                c3 = 1;
                const items = [closure_0];
                c4 = 2;
                c5 = 1;
                const obj5 = { value: obj2.fetchApplications(items, false), done: false };
                obj2 = closure_2_1(first[7]);
                return obj5;
              }
            } else {
              if (1 === c4) {
                c3 = 0;
                const tmp6 = closure_130_0;
                if (tmp6) {
                  c3(closure_0);
                }
              } else if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 0;
                c5 = 3;
                obj = { value, done: true };
                return obj;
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
      });
      return obj(...arguments);
    };
    if (null != obj) {
      let c0 = true;
      fetch(tmp);
      return () => {
        c0 = false;
      };
    }
  }, items2);
  let obj2 = require("get initialized");
  const items3 = [stateFromStores3];
  const items4 = [stateFromStores, first];
  let stateFromStores1 = obj2.useStateFromStores(items3, () => {
    const tmp2 = null != stateFromStores && tmp !== first && !ApplicationStore.isHydrated(tmp) && !ApplicationStore.didFetchingApplicationFail(tmp);
    return tmp2;
  }, items4);
  let obj3 = require("get initialized");
  const items5 = [ConjureProjectStore];
  const items6 = [arg0, stateFromStores];
  stateFromStores2 = obj3.useStateFromStores(items5, () => {
    const tmp = null == stateFromStores && null != ConjureProjectStore.getProject(closure_0) && null == ConjureProjectStore.getIntegrationStatus(closure_0);
    return tmp;
  }, items6);
  const tmp7 = stateFromStores2(react.useState(null), 2);
  react = tmp7[1];
  const items7 = [arg0, stateFromStores2];
  const first1 = tmp7[0];
  const effect1 = react.useEffect(() => {
    let _false;
    function read() {
      return obj(...arguments);
    }
    let obj = function _read() {
      obj = _asyncToGenerator(async (arg0, value) => {
        let obj2;
        if (c3 === 2) {
          c3 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp3 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj3 = { value, done: true };
            return obj3;
          } else {
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else {
          let c2;
          try {
            c3 = 2;
            if (0 === c1) {
              if (arg0 === 1) {
                c3 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 3;
                const obj4 = { value, done: true };
                return obj4;
              } else {
                closure_0 = tmp;
                c2 = 1;
                c1 = 2;
                c3 = 1;
                const obj5 = { value: obj2.getProject(closure_0), done: false };
                obj2 = _false(first[8]);
                return obj5;
              }
            } else {
              if (1 === tmp4) {
                c2 = 0;
                const tmp6 = closure_128_0;
                if (tmp6) {
                  closure_1_5(closure_0);
                }
              } else if (arg0 === 1) {
                c3 = 3;
                throw value;
              } else if (arg0 === 2) {
                c2 = 0;
                c3 = 3;
                obj = { value, done: true };
                return obj;
              } else {
                c2 = 0;
              }
              c3 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          } catch (tmp13) {
            if (0 === c2) {
              c3 = 3;
              throw tmp13;
            } else {
              c1 = 1;
            }
          }
        }
      });
      return obj(...arguments);
    };
    if (stateFromStores2) {
      let c0 = true;
      const tmp = read();
      return () => {
        let c0 = false;
      };
    }
  }, items7);
  let obj4 = require("get initialized");
  const items8 = [ConjureProjectStore, stateFromStores3];
  const items9 = [arg0];
  stateFromStores3 = obj4.useStateFromStores(items8, () => conjureRemixApprovablePermissionsDefault(closure_0), items9);
  let obj5 = {
    permissions: react.useMemo(() => {
      let items;
      if (null == stateFromStores3) {
        items = [];
      } else {
        const obj = conjureBotPermissions;
        items = obj.conjureBotPermissionNames(tmp);
      }
      return items;
    }, items10),
    loading: stateFromStores1
  };
  items10 = [stateFromStores3];
  if (!stateFromStores1) {
    if (stateFromStores2) {
      stateFromStores2 = first1 !== arg0;
    }
    stateFromStores1 = stateFromStores2;
  }
  return obj5;
};
