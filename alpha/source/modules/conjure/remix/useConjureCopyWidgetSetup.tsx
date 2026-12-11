// Module ID: 10833
// Function ID: 10834
// Name: useConjureCopyWidgetSetup
// Dependencies: [5, 19, 502, 5425, 7870, 5426, 572, 504, 5361, 10834, 2]
// Exports: default, hasProfileWidget

// Module 10833 (useConjureCopyWidgetSetup)
import DispatcherDefault from "Dispatcher" /* 572 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5426 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5425 */;
import ConjureRemixStore from "ConjureRemixStore" /* 7870 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c3, c4, closure_0, dependencyMap;

function setConjureCopyWidgetOffered(applicationId, offered) {
  const obj = DispatcherDefault;
  const obj2 = { type: "CONJURE_COPY_WIDGET_OFFER_SET", applicationId, offered };
  obj.dispatch(obj2);
}
const result = size.fileFinishedImporting("modules/conjure/remix/useConjureCopyWidgetSetup.tsx");

export default function useConjureCopyWidgetSetup(arg0, arg1, arg2, arg3) {
  let closure_2;
  _require = arg0;
  let closure_1 = arg1;
  dependencyMap = arg2;
  let closure_3 = arg3;
  let obj = require("get initialized");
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
  const effect = stateFromStores.useEffect(() => {
    const tmp = closure_1 && stateFromStores;
    if (tmp) {
      closure_2();
    }
  }, items4);
  const items5 = [arg1, stateFromStores1, arg2, arg3];
  const effect1 = stateFromStores.useEffect(() => {
    function finish(arg0) {
      return obj(...arguments);
    }
    let obj = function _finish() {
      obj = _asyncToGenerator(async (arg0, value) => {
        let obj5;
        let v1;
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
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else {
          try {
            let id;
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
                id = stateFromStores1.getId();
                const ignoreErrors = _true(closure_2_2[8]).ignoreErrors;
                const tmp27 = _true(closure_2_2[8]);
                c3 = 1;
                c4 = 1;
                const obj4 = { value: ignoreErrors(obj5.fetchWidgetConfigs(closure_0, { force: true })), done: false };
                obj5 = _true(closure_2_2[9]);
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
              const tmp6 = closure_130_0 || stateFromStores1.getId() !== id;
              if (!tmp6) {
                closure_2_8(closure_0, true);
                tmp4();
                c3();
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
    const tmp = obj;
    if (tmp) {
      const tmp3 = null;
      if (null != stateFromStores1) {
        let c0 = false;
        const tmp4 = _true;
        obj = _true(closure_2[8]);
        obj.ignoreErrors(finish(tmp2));
        return () => {
          let c0 = true;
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
export { setConjureCopyWidgetOffered };
