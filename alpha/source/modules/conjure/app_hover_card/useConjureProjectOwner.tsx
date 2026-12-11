// Module ID: 13885
// Function ID: 13886
// Name: useConjureProjectOwner
// Dependencies: [5, 32, 19, 1389, 11913, 504, 2]
// Exports: default

// Module 13885 (useConjureProjectOwner)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1389 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c3, c4, closure_0;

const result = size.fileFinishedImporting("modules/conjure/app_hover_card/useConjureProjectOwner.tsx");

export default function useConjureProjectOwner(owner_user_id, arg1) {
  let closure_3;
  let first;
  let stateFromStores;
  _require = arg1;
  owner_user_id = undefined;
  if (owner_user_id != null) {
    owner_user_id = owner_user_id.owner_user_id;
  }
  if (owner_user_id == null) {
    owner_user_id = null;
  }
  [first, _slicedToArray] = stateFromStores.useState(null);
  const items = [arg1, owner_user_id];
  const effect = stateFromStores.useEffect(() => {
    let _false;
    function requestOwner(arg0) {
      return obj(...arguments);
    }
    let obj = function _requestOwner() {
      let user;
      obj = _asyncToGenerator(async (arg0, value) => {
        let obj2;
        let v1;
        closure_0 = arg0;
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
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else {
          try {
            c4 = 2;
            if (0 === c3) {
              if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 3;
                const obj4 = { value, done: true };
                return obj4;
              } else {
                let closure_2 = tmp4;
                let closure_1 = tmp;
                c3 = 1;
                c4 = 1;
                const obj5 = { value: obj2.requestMessageAuthor(closure_0), done: false };
                obj2 = _false(closure_2_1[4]);
                return obj5;
              }
            } else if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              obj = { value, done: true };
              return obj;
            } else {
              const tmp6 = closure_130_0 && null == user.getUser(closure_0);
              if (tmp6) {
                c3(closure_0);
              }
              c4 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          } catch (tmp19) {
            c4 = 3;
            throw tmp19;
          }
        }
      });
      return obj(...arguments);
    };
    const tmp = c0;
    if (tmp) {
      const tmp3 = null;
      if (null != obj) {
        c0 = true;
        const tmp4 = requestOwner(tmp2);
        return () => {
          let c0 = false;
        };
      }
    }
  }, items);
  let obj = require("get initialized");
  const items1 = [UserStore];
  const items2 = [owner_user_id];
  stateFromStores = obj.useStateFromStores(items1, () => {
    let tmp2 = null;
    if (null != owner_user_id) {
      let user = UserStore.getUser(tmp);
      if (user == null) {
        user = null;
      }
      tmp2 = user;
    }
    return tmp2;
  }, items2);
  const items3 = [stateFromStores, owner_user_id, first];
  return stateFromStores.useMemo(() => {
    let tmp2;
    const obj = { owner: stateFromStores, isSettled: tmp2 };
    tmp2 = null == owner_user_id;
    const tmp = owner_user_id;
    if (!tmp2) {
      tmp2 = null != stateFromStores;
    }
    if (!tmp2) {
      tmp2 = first === tmp;
    }
    return obj;
  }, items3);
};
