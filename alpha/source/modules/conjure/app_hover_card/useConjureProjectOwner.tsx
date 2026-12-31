// Module ID: 11025
// Function ID: 11026
// Name: useConjureProjectOwner
// Dependencies: [5, 32, 19, 1392, 11026, 504, 5553, 2]
// Exports: default

// Module 11025 (useConjureProjectOwner)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1392 */;
import size from "module_2" /* 2 */;

let c3, c4, closure_1, dependencyMap, user;

const result = size.fileFinishedImporting("modules/conjure/app_hover_card/useConjureProjectOwner.tsx");

export default function useConjureProjectOwner(owner_user_id, arg1) {
  let closure_2;
  let first;
  const f102329 = () => {
    let _false;
    function requestUser(arg0) {
      return obj(...arguments);
    }
    let obj = function _requestUser() {
      obj = closure_2(function*(arg0, value) {
        let obj2;
        let closure_0 = arg0;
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
            return { value: "JSON", done: null };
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
                closure_1 = tmp;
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
                tmp4(closure_0);
              }
              c4 = 3;
              return { value: "JSON", done: null };
            }
          } catch (tmp19) {
            c4 = 3;
            throw tmp19;
          }
        }
      });
      return obj(...arguments);
    };
    const tmp = obj;
    if (tmp) {
      const tmp3 = null;
      if (null != c0) {
        c0 = true;
        const tmp4 = requestUser(tmp2);
        return () => {
          let c0 = false;
        };
      }
    }
  };
  const f102330 = () => {
    let tmp2 = null;
    if (null != conjureOriginalOwnerId) {
      user = user.getUser(tmp);
      if (user == null) {
        user = null;
      }
      tmp2 = user;
    }
    return tmp2;
  };
  owner_user_id = undefined;
  if (owner_user_id != null) {
    owner_user_id = owner_user_id.owner_user_id;
  }
  if (owner_user_id == null) {
    owner_user_id = null;
  }
  let tmp2 = owner_user_id;
  let tmp3 = dependencyMap;
  let obj = owner_user_id(5553);
  const conjureOriginalOwnerId = obj.getConjureOriginalOwnerId(owner_user_id);
  let obj2 = react;
  [first, closure_2] = react.useState(null);
  const items = [arg1, owner_user_id];
  const effect = react.useEffect(f102329, items);
  let obj3 = owner_user_id(504);
  const items1 = [UserStore];
  const items2 = [owner_user_id];
  const stateFromStores = obj3.useStateFromStores(items1, f102330, items2);
  dependencyMap = arg1;
  const tmp5Result = _slicedToArray(obj2.useState(null), 2);
  closure_2 = tmp5Result[1];
  const items3 = [arg1, conjureOriginalOwnerId];
  const first1 = tmp5Result[0];
  const effect1 = obj2.useEffect(f102329, items3);
  const items4 = [UserStore];
  const items5 = [conjureOriginalOwnerId];
  const tmp2Result = tmp2(504);
  const stateFromStores1 = tmp2Result.useStateFromStores(items4, f102330, items5);
  let closure_3 = tmp16;
  const items6 = [stateFromStores, stateFromStores1, tmp11, tmp16];
  return obj2.useMemo(() => ({ owner: stateFromStores, originalOwner: stateFromStores1, isSettled: closure_1 && closure_3 }), items6);
};
