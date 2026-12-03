// Module ID: 10599
// Function ID: 10600
// Name: useConjureRemixPermissions
// Dependencies: [5, 32, 19, 5338, 504, 7718, 7761, 2]
// Exports: default

// Module 10599 (useConjureRemixPermissions)
import conjureBotPermissions from "conjureBotPermissions" /* 7761 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5338 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c1, c3, closure_0;

const result = size.fileFinishedImporting("modules/conjure/remix/useConjureRemixPermissions.tsx");

export default function useConjureRemixPermissions(arg0) {
  let items5;
  let stateFromStores;
  let stateFromStores1;
  _require = arg0;
  let obj = require("get initialized");
  let items = [ConjureProjectStore];
  const items1 = [arg0];
  stateFromStores = obj.useStateFromStores(items, () => {
    const tmp2 = null != ConjureProjectStore.getProject(closure_0) && null == ConjureProjectStore.getIntegrationStatus(closure_0);
    return tmp2;
  }, items1);
  let tmp2 = stateFromStores1(react.useState(null), 2);
  let closure_2 = tmp2[1];
  const items2 = [arg0, stateFromStores];
  const first = tmp2[0];
  const effect = react.useEffect(() => {
    let _false;
    function read() {
      return obj(...arguments);
    }
    let obj = function _read() {
      obj = _asyncToGenerator(async (arg0, value) => {
        let obj2;
        let v0;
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
            return { value: "JSON", done: null };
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
                obj2 = _false(closure_2_1[5]);
                return obj5;
              }
            } else {
              if (1 === tmp4) {
                c2 = 0;
                const tmp6 = closure_128_0;
                if (tmp6) {
                  c2(closure_0);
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
              return { value: "JSON", done: null };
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
    if (obj) {
      let c0 = true;
      const tmp = read();
      return () => {
        let c0 = false;
      };
    }
  }, items2);
  let obj2 = require("get initialized");
  const items3 = [ConjureProjectStore];
  const items4 = [arg0];
  stateFromStores1 = obj2.useStateFromStores(items3, () => {
    const integrationStatus = ConjureProjectStore.getIntegrationStatus(closure_0);
    let prop;
    if (integrationStatus != null) {
      prop = integrationStatus.approvable_bot_permissions;
    }
    return prop;
  }, items4);
  let obj3 = {
    permissions: react.useMemo(() => {
      let items;
      if (null == stateFromStores1) {
        items = [];
      } else {
        const obj = conjureBotPermissions;
        items = obj.conjureBotPermissionNames(tmp);
      }
      return items;
    }, items5),
    loading: stateFromStores
  };
  items5 = [stateFromStores1];
  if (stateFromStores) {
    stateFromStores = first !== arg0;
  }
  return obj3;
};
