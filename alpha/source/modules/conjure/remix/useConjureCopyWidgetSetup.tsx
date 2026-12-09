// Module ID: 10787
// Function ID: 10788
// Name: useConjureCopyWidgetSetup
// Dependencies: [5, 19, 7808, 502, 5387, 7830, 5388, 7818, 7812, 504, 5323, 2]
// Exports: default, hasProfileWidget

// Module 10787 (useConjureCopyWidgetSetup)
import ConjureProjectTypes from "ConjureProjectTypes" /* 5388 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react_mod from "react" /* 19 */;
import UserProfileStore from "UserProfileStore" /* 7808 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5387 */;
import ConjureRemixStore from "ConjureRemixStore" /* 7830 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c3, c5, c6, dependencyMap, id;

let obj = function _isOnOwnProfile() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_0;
    let obj3;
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
        return { value: "JSON", done: null };
      }
    } else {
      let c4;
      try {
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let closure_3 = tmp;
            let closure_2 = tmp4;
            id = undefined;
            id = id.getId();
            c4 = 1;
            c5 = 2;
            c6 = 1;
            const obj5 = { value: obj3.fetchProfile(id), done: false };
            obj3 = require("UserActionCreators");
            return obj5;
          }
        } else if (1 === c5) {
          c4 = 0;
          c6 = 3;
          return { value: false, done: true };
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          c6 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          c4 = 0;
          const userProfile = closure_131_4.getUserProfile(id);
          let widgets;
          if (userProfile != null) {
            widgets = userProfile.widgets;
          }
          let closure_1 = widgets;
          if (widgets == null) {
            closure_1 = [];
          }
          c6 = 3;
          obj = {
            value: closure_1.some((item) => {
                    obj = closure_0(closure_1[8]);
                    return obj.isApplicationWidgetWithId(item, closure_1_0);
                  }),
            done: true
          };
          return obj;
        }
      } catch (tmp18) {
        if (0 === c4) {
          c6 = 3;
          throw tmp18;
        } else {
          c5 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
let react = react_mod;
const result = size.fileFinishedImporting("modules/conjure/remix/useConjureCopyWidgetSetup.tsx");

export default function useConjureCopyWidgetSetup(arg0, arg1, arg2, arg3) {
  let closure_3;
  _require = arg0;
  dependencyMap = arg1;
  let closure_2 = arg2;
  react = arg3;
  obj = require("get initialized");
  const items = [ConjureRemixStore];
  const items1 = [arg0];
  const stateFromStores = obj.useStateFromStores(items, () => null != ConjureRemixStore.getFailure(closure_0), items1);
  let obj2 = require("get initialized");
  const items2 = [ConjureProjectStore];
  const items3 = [arg0];
  const stateFromStores1 = obj2.useStateFromStores(items2, () => {
    const project = ConjureProjectStore.getProject(closure_0);
    let flag;
    if (project != null) {
      const supported_surfaces = project.supported_surfaces;
      if (supported_surfaces != null) {
        flag = supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.PROFILE_WIDGET);
      }
    }
    if (flag == null) {
      flag = false;
    }
    let tmp4;
    if (flag) {
      let application_id;
      if (project != null) {
        application_id = project.application_id;
      }
      tmp4 = application_id;
    }
    return tmp4;
  }, items3);
  const items4 = [arg1, stateFromStores, arg2];
  const effect = react.useEffect(() => {
    const tmp = closure_1 && stateFromStores;
    if (tmp) {
      closure_2();
    }
  }, items4);
  const items5 = [arg1, stateFromStores1, arg2, arg3];
  const effect1 = react.useEffect(() => {
    function finish(arg0) {
      return obj(...arguments);
    }
    obj = function _finish() {
      obj = _asyncToGenerator(async (arg0, value) => {
        let v1;
        function isOnOwnProfile() {
          return closure_1_8(...arguments);
        }
        closure_0 = arg0;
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
                const obj3 = { value, done: true };
                return obj3;
              } else {
                closure_1 = tmp;
                closure_0 = undefined;
                c3 = 1;
                c4 = 1;
                const obj4 = { value: isOnOwnProfile(closure_0), done: false };
                return obj4;
              }
            } else if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              obj = { value, done: true };
              return obj;
            } else {
              closure_0 = value;
              const tmp7 = closure_130_0;
              if (!tmp7) {
                tmp4();
                const tmp10 = closure_0;
                if (tmp10) {
                  c3();
                }
              }
              c4 = 3;
              return { value: "JSON", done: null };
            }
          } catch (tmp15) {
            c4 = 3;
            throw tmp15;
          }
        }
      });
      return obj(...arguments);
    };
    const tmp = obj;
    if (tmp) {
      const tmp3 = null;
      if (null != stateFromStores1) {
        let c0 = false;
        const tmp4 = closure_0;
        obj = closure_0(closure_1[10]);
        obj.ignoreErrors(finish(tmp2));
        return () => {
          c0 = true;
        };
      }
    }
  }, items5);
};
export function hasProfileWidget(project) {
  let flag;
  if (project != null) {
    const supported_surfaces = project.supported_surfaces;
    if (supported_surfaces != null) {
      flag = supported_surfaces.includes(ConjureProjectTypes.ConjureSupportedSurface.PROFILE_WIDGET);
    }
  }
  if (flag == null) {
    flag = false;
  }
  return flag;
}
