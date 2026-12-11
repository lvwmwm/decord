// Module ID: 15874
// Function ID: 15875
// Name: useConjureAddWidgetToProfile
// Dependencies: [5, 32, 19, 7847, 1389, 504, 15875, 5361, 10833, 2]
// Exports: default

// Module 15874 (useConjureAddWidgetToProfile)
import utils_FunctionUtils from "utils/FunctionUtils" /* 5361 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import UserProfileStore from "UserProfileStore" /* 7847 */;
import UserStore from "UserStore" /* 1389 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c1, c2, c4, currentUser;

function useConjureWidgetAdd(arg0) {
  let closure_3;
  let stateFromStores1;
  let userProfile;
  _require = arg0;
  let obj = function _add() {
    let ref;
    obj = _asyncToGenerator(async (arg0, value) => {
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
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_0 = tmp;
              if (!ref.current) {
                const tmp20 = stateFromStores1;
                if (tmp20) {
                  ref.current = true;
                  closure_2_3(true);
                  c3 = 1;
                  c1 = 2;
                  c4 = 1;
                  const obj4 = { value: closure_2_0(), done: false };
                  return obj4;
                }
              }
            }
          } else if (1 === tmp4) {
            c3 = 0;
            closure_128_2.current = false;
            closure_128_3(false);
            throw closure_2;
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            closure_128_2.current = false;
            closure_128_3(false);
            c4 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            c3 = 0;
            closure_128_2.current = false;
            closure_128_3(false);
          }
          c4 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } catch (tmp25) {
          closure_2 = tmp25;
          if (0 === c3) {
            c4 = 3;
            throw tmp25;
          } else {
            c1 = 1;
          }
        }
      }
    });
    return obj(...arguments);
  };
  obj = require("get initialized");
  const items = [UserStore];
  const stateFromStores = obj.useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  let obj2 = require("get initialized");
  const items1 = [UserProfileStore];
  const items2 = [stateFromStores];
  stateFromStores1 = obj2.useStateFromStores(items1, () => {
    let isLoadedProfileResult = null != stateFromStores;
    if (isLoadedProfileResult) {
      obj = stateFromStores(stateFromStores1[6]);
      isLoadedProfileResult = obj.isLoadedProfile(userProfile.getUserProfile(tmp));
    }
    return isLoadedProfileResult;
  }, items2);
  let closure_2 = obj.useRef(false);
  const tmp3 = _slicedToArray(obj.useState(false), 2);
  _slicedToArray = tmp3[1];
  let obj3 = {
    adding: tmp3[0],
    disabled: !stateFromStores1,
    add() {
      function add() {
        return obj(...arguments);
      }
      obj = utils_FunctionUtils;
      obj.ignoreErrors(add());
    }
  };
  return obj3;
}
let _asyncToGenerator = _asyncToGenerator_mod;
let _slicedToArray = _slicedToArray_mod;
let result = size.fileFinishedImporting("modules/conjure/server_widgets/useConjureAddWidgetToProfile.tsx");

export default function useConjureAddWidgetToProfile(arg0, arg1, arg2) {
  let closure_2;
  let closure_0 = arg0;
  let closure_1 = arg1;
  _asyncToGenerator = arg2;
  return useConjureWidgetAdd(_asyncToGenerator(async function(arg0, value) {
    let obj5;
    if (c3 === 2) {
      c3 = 3;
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
      try {
        let application_id;
        c3 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_1 = tmp4;
            application_id = tmp.application_id;
            const obj9 = tmp(closure_1[6]);
            const tmp23 = tmp;
            if (!obj9.isTurningOnConjureServerWidget(application_id)) {
              if ("guild" !== tmp23.install_scope) {
                c2 = 2;
                c3 = 1;
                const obj4 = { value: obj5.addOwnConjureWidgetToProfile(application_id, showToast.showToast), done: false };
                obj5 = tmp(closure_1[6]);
                return obj4;
              } else {
                const self = this;
                const self2 = this;
                const promise = new Promise((arg0) => showToast.turnOnServerWidget(closure_1_0, closure_2_1, id.id, arg0));
                c2 = 1;
                c3 = 1;
                const obj6 = { value: promise, done: false };
                return obj6;
              }
            }
          }
        } else if (1 === c2) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj7 = { value, done: true };
            return obj7;
          }
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj8 = { value, done: true };
          return obj8;
        } else if (value) {
          const obj = tmp(closure_1[8]);
          const result = obj.setConjureCopyWidgetOffered(application_id, false);
          closure_129_1();
        }
        c3 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp19) {
        c3 = 3;
        throw tmp19;
      }
    }
  }));
};
export { useConjureWidgetAdd };
